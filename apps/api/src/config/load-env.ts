import { config } from 'dotenv';
import { envSchema } from './env';

const envFile = process.env.NODE_ENV === 'production' ? '.env.prod' : '.env.dev';

config({ path: [envFile, '.env'] });

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('❌ Invalid environment variables', parsedEnv.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsedEnv.data;
