
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  MONGODB_URI: z.string().trim().optional(),
  CORS_ORIGIN: z.string().trim().default('http://localhost:5173'),

  // Resend email configuration
  RESEND_API_KEY: z.string().trim().optional(),
  RESEND_FROM_EMAIL: z
    .string()
    .trim()
    .default('Portfolio Contact <onboarding@resend.dev>'),

  // Keep SMTP settings temporarily during migration
  SMTP_HOST: z.string().trim().optional(),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: z
    .string()
    .trim()
    .optional()
    .transform((val) => val === 'true'),
  SMTP_USER: z.string().trim().optional(),
  SMTP_PASS: z.string().trim().optional(),
  CONTACT_RECEIVER_EMAIL: z.string().trim().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.issues);
  process.exit(1);
}

export const env = {
  ...parsed.data,
  get NODE_ENV(): 'development' | 'production' | 'test' {
    return (process.env.NODE_ENV as 'development' | 'production' | 'test') || parsed.data.NODE_ENV;
  },
  set NODE_ENV(val: 'development' | 'production' | 'test') {
    process.env.NODE_ENV = val;
    parsed.data.NODE_ENV = val;
  },
};

export function isPlaceholderValue(value: string | undefined): boolean {
  if (!value) return true;

  const normalized = value.toLowerCase();

  return (
    normalized.includes('<username>') ||
    normalized.includes('<password>') ||
    normalized.includes('<cluster>') ||
    normalized === 'your-email@example.com' ||
    normalized === 'your-app-specific-password'
  );
}
