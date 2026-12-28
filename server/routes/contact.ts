import crypto from 'node:crypto';
import {Router, type Request, type Response} from 'express';
import rateLimit from 'express-rate-limit';
import {z} from 'zod';
import {isDatabaseConfigured, isSmtpConfigured} from '../config/env.ts';
import {connectDatabase} from '../db/connect.ts';
import {ContactMessage} from '../models/ContactMessage.ts';
import {sendContactNotification} from '../services/mailer.ts';

const sanitizeSingleLine = (input: string): string =>
  input.replaceAll(/[\u0000-\u001F\u007F]+/g, ' ').replaceAll(/\s+/g, ' ').trim();

const sanitizeMultiline = (input: string): string =>
  input
    .replaceAll('\r\n', '\n')
    .replaceAll('\r', '\n')
    .replaceAll(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

const contactSchema = z
  .object({
    name: z
      .string({error: 'Name is required.'})
      .transform(sanitizeSingleLine)
      .pipe(
        z
          .string()
          .min(2, 'Please enter at least 2 characters for your name.')
          .max(100, 'Name must be 100 characters or fewer.')
      ),
    email: z
      .string({error: 'Email address is required.'})
      .transform((value) => sanitizeSingleLine(value).toLowerCase())
      .pipe(
        z
          .string()
          .min(5, 'Please enter a valid email address.')
          .max(160, 'Email address must be 160 characters or fewer.')
          .email('Please enter a valid email address.')
      ),
    subject: z
      .string({error: 'Subject is required.'})
      .transform(sanitizeSingleLine)
      .pipe(
        z
          .string()
          .min(3, 'Subject must be at least 3 characters.')
          .max(160, 'Subject must be 160 characters or fewer.')
      ),
    message: z
      .string({error: 'Message is required.'})
      .transform(sanitizeMultiline)
      .pipe(
        z
          .string()
          .min(10, 'Message must be at least 10 characters.')
          .max(2500, 'Message must be 2500 characters or fewer.')
      ),
  })
  .strict();

const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many inquiries sent recently. Please try again in 15 minutes or email udesphande2613@gmail.com directly.',
  },
});

function hashClientIp(ip: string | undefined): string | undefined {
  if (!ip) return undefined;
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

export const contactRouter = Router();

contactRouter.post('/', contactRateLimiter, async (req: Request, res: Response) => {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    res.status(400).json({
      success: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  const {name, email, subject, message} = parsed.data;
  const submittedAt = new Date().toISOString();
  const dbConfigured = isDatabaseConfigured();
  const smtpConfigured = isSmtpConfigured();

  // Fail honestly if neither persistence nor email delivery is configured.
  if (!dbConfigured && !smtpConfigured) {
    res.status(503).json({
      success: false,
      savedToDatabase: false,
      emailDelivered: false,
      error:
        'Automated message delivery is not configured on this deployment yet. Please reach out directly at udesphande2613@gmail.com.',
    });
    return;
  }

  // Handle database persistence and email delivery independently.
  let savedToDatabase = false;
  let savedRecordId: string | null = null;
  let databaseError = false;

  if (dbConfigured) {
    try {
      const connected = await connectDatabase();
      if (connected) {
        const record = await ContactMessage.create({
          name,
          email,
          subject,
          message,
          emailDelivered: false,
          ipHash: hashClientIp(req.ip),
        });
        savedToDatabase = true;
        savedRecordId = String(record._id);
      } else {
        databaseError = true;
      }
    } catch (error) {
      databaseError = true;
      const reason = error instanceof Error ? error.message : 'Unknown error';
      console.error(`[contact] Database save failed: ${reason}`);
    }
  }

  let emailDelivered = false;
  let emailError = false;

  if (smtpConfigured) {
    const emailResult = await sendContactNotification({
      name,
      email,
      subject,
      message,
      submittedAt,
    });
    emailDelivered = emailResult.sent;
    if (!emailResult.sent && !emailResult.skipped) {
      emailError = true;
    }
  }

  if (savedToDatabase && savedRecordId && emailDelivered) {
    try {
      await ContactMessage.findByIdAndUpdate(savedRecordId, {
        $set: {emailDelivered: true},
      });
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'Unknown error';
      console.error(`[contact] Failed to update emailDelivered flag: ${reason}`);
    }
  }

  if (!savedToDatabase && !emailDelivered) {
    res.status(503).json({
      success: false,
      savedToDatabase: false,
      emailDelivered: false,
      error:
        databaseError || emailError
          ? 'Your message could not be delivered due to a temporary service issue. Please email udesphande2613@gmail.com directly.'
          : 'Message delivery services are currently unavailable. Please email udesphande2613@gmail.com directly.',
    });
    return;
  }

  if (savedToDatabase && emailDelivered) {
    res.status(201).json({
      success: true,
      savedToDatabase: true,
      emailDelivered: true,
      message: 'Your message was saved and delivered. Thank you for reaching out.',
    });
    return;
  }

  if (savedToDatabase) {
    res.status(201).json({
      success: true,
      savedToDatabase: true,
      emailDelivered: false,
      message: smtpConfigured
        ? 'Your message was saved securely, though the email notification could not be sent right now.'
        : 'Your message was saved securely to the database. Email notifications are not configured on this environment.',
    });
    return;
  }

  res.status(200).json({
    success: true,
    savedToDatabase: false,
    emailDelivered: true,
    message: databaseError
      ? 'Your email was delivered, though the database backup could not be written right now.'
      : 'Your message was delivered via email.',
  });
});
