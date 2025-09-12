import { s3ClientFactory } from './clients/s3-client';
import { sesClientFactory } from './clients/ses-client';
import { configFactory } from './config/config-factory';

// Configuration
export { configFactory,ConfigFactory } from './config/config-factory';
export * from './types/config';

// S3 Client
export { s3ClientFactory,S3ClientFactory } from './clients/s3-client';
export type {
  S3DownloadOptions,
  S3ListOptions,
  S3SignedUrlOptions,S3UploadOptions
} from './clients/s3-client';

// SES Client
export { sesClientFactory,SESClientFactory } from './clients/ses-client';
export type {
  BulkEmailRecipient,
  BulkTemplatedEmailOptions,EmailOptions,EmailTemplate,TemplatedEmailOptions
} from './clients/ses-client';
export type { SendEmailCommandOutput, SendEmailCommandInput } from '@aws-sdk/client-ses';
export { SendEmailCommand } from '@aws-sdk/client-ses';

// Initialize function for easy setup
export function initializeAWSClients(environment: 'dev' | 'prod' | 'staging' = 'dev') {
  const config = configFactory.createConfig(environment);
  
  return {
    config,
    s3: s3ClientFactory,
    ses: sesClientFactory,
  };
}
