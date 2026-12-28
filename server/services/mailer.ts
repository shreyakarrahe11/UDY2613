import nodemailer, {type Transporter} from 'nodemailer';
import {env, isSmtpConfigured} from '../config/env.ts';

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
  }
  return transporter;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripHeaderControls(value: string): string {
  return value.replaceAll(/[\r\n\0\t]+/g, ' ').trim();
}

export interface ContactNotificationPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export async function sendContactNotification(
  payload: ContactNotificationPayload
): Promise<{sent: boolean; skipped?: boolean; reason?: string}> {
  if (!isSmtpConfigured()) {
    return {sent: false, skipped: true, reason: 'SMTP is not configured'};
  }

  const safeSubject = stripHeaderControls(payload.subject);
  const safeName = stripHeaderControls(payload.name);
  const safeEmail = stripHeaderControls(payload.email);

  const fromAddress = env.smtpFrom || env.smtpUser;

  const textBody = [
    'New portfolio contact inquiry',
    '-----------------------------',
    `From: ${safeName} <${safeEmail}>`,
    `Subject: ${safeSubject}`,
    `Received: ${payload.submittedAt}`,
    '',
    payload.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#0D1726; color:#F1F5F9; padding:24px;">
      <div style="max-width:600px; margin:0 auto; background:#122638; border:1px solid #274458; padding:24px;">
        <p style="font-size:12px; letter-spacing:0.08em; color:#5EEAD4; margin:0 0 8px 0;">PORTFOLIO INQUIRY</p>
        <h2 style="font-size:20px; margin:0 0 20px 0; color:#F1F5F9;">${escapeHtml(safeSubject)}</h2>
        <p style="margin:0 0 6px 0; color:#A7BAC9; font-size:14px;"><strong style="color:#F1F5F9;">Name:</strong> ${escapeHtml(safeName)}</p>
        <p style="margin:0 0 6px 0; color:#A7BAC9; font-size:14px;"><strong style="color:#F1F5F9;">Email:</strong> ${escapeHtml(safeEmail)}</p>
        <p style="margin:0 0 20px 0; color:#A7BAC9; font-size:14px;"><strong style="color:#F1F5F9;">Received:</strong> ${escapeHtml(payload.submittedAt)}</p>
        <div style="border-top:1px solid #274458; padding-top:16px; white-space:pre-wrap; line-height:1.6; color:#F1F5F9; font-size:14px;">${escapeHtml(payload.message)}</div>
      </div>
    </div>
  `;

  try {
    const client = getTransporter();
    await client.sendMail({
      from: fromAddress,
      to: env.contactRecipientEmail,
      replyTo: safeEmail,
      subject: `[Portfolio] ${safeSubject}`,
      text: textBody,
      html: htmlBody,
    });
    return {sent: true};
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown SMTP error';
    console.error(`[mail] Notification send failed: ${message}`);
    return {sent: false, reason: 'Email transport failed'};
  }
}
