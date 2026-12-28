import dotenv from 'dotenv';

dotenv.config();

const parseBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (typeof value !== 'string') return fallback;
  return value.trim().toLowerCase() === 'true';
};

const parsePort = (value: string | undefined, fallback: number): number => {
  const parsed = Number.parseInt(value ?? '', 10);
  if (Number.isNaN(parsed) || parsed <= 0 || parsed > 65535) {
    return fallback;
  }
  return parsed;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: (process.env.NODE_ENV ?? 'development') === 'production',
  port: parsePort(process.env.PORT, 3000),
  mongodbUri: (process.env.MONGODB_URI ?? '').trim(),
  smtpHost: (process.env.SMTP_HOST ?? '').trim(),
  smtpPort: parsePort(process.env.SMTP_PORT, 587),
  smtpSecure: parseBoolean(process.env.SMTP_SECURE, false),
  smtpUser: (process.env.SMTP_USER ?? '').trim(),
  smtpPass: (process.env.SMTP_PASS ?? '').trim(),
  smtpFrom: (process.env.SMTP_FROM ?? '').trim(),
  contactRecipientEmail: (
    process.env.CONTACT_RECIPIENT_EMAIL ?? 'udesphande2613@gmail.com'
  ).trim(),
};

export const isSmtpConfigured = (): boolean =>
  Boolean(env.smtpHost && env.smtpUser && env.smtpPass && env.contactRecipientEmail);

export const isDatabaseConfigured = (): boolean => Boolean(env.mongodbUri);
