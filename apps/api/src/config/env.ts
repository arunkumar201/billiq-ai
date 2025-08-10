import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.coerce.number().default(3001),
  DATABASE_URL: z.string().url(),
  ALLOWED_ORIGINS: z.string().optional(),
  WEB_URL: z.url().optional().default('http:localhost:3000'),
});

export type EnvVars = z.infer<typeof envSchema>;
