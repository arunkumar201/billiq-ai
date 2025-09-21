import { configFactory } from './config/config-factory';
import { s3ClientFactory } from './clients/s3-client';
import { sesClientFactory } from './clients/ses-client';

export { configFactory, ConfigFactory } from './config/config-factory';
export * from './types/config';

export { s3ClientFactory, type S3ClientFactory } from './clients/s3-client';
export type { S3SignedUrlOptions } from './clients/s3-client';

export { sesClientFactory, type SESClientFactory } from './clients/ses-client';

export function initializeAWSClients(environment: 'dev' | 'prod' | 'staging' = 'dev') {
  const config = configFactory.createConfig(environment);

  return {
    config,
    s3: s3ClientFactory,
    ses: sesClientFactory,
  };
}
