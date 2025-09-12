import * as cdk from 'aws-cdk-lib';
import 'source-map-support/register';
import { S3Stack } from '../src/stacks/s3-stack';
import { SESStack } from '../src/stacks/ses-stack';

const app = new cdk.App();

const environment = (app.node.tryGetContext('env') || 'dev') as 'dev' | 'prod' | 'staging';
const appName = 'billiq-ai';

const account = process.env.CDK_DEFAULT_ACCOUNT || process.env.AWS_ACCOUNT_ID;
const region = process.env.CDK_DEFAULT_REGION || process.env.AWS_REGION || 'ap-south-1';

if (!account) {
  console.warn('Warning: AWS account ID not set. Using CDK default account.');
}

const env = { account, region };

// Stack name prefix based on environment
const stackPrefix = `${appName}-${environment}`;

// Create S3 Stack
export const s3Stack = new S3Stack(app, `${stackPrefix}-s3`, {
  env,
  environment,
  appName,
  description: `S3 buckets for ${appName} ${environment} environment`,
  tags: {
    Environment: environment,
    Application: appName,
    ManagedBy: 'CDK',
  },
});

// Create SES Stack
export const sesStack = new SESStack(app, `${stackPrefix}-ses`, {
  env,
  environment,
  appName,
  domain: environment === 'prod' ? 'billiq-ai.com' : undefined,
  notificationEmail: process.env.NOTIFICATION_EMAIL,
  description: `SES configuration for ${appName} ${environment} environment`,
  tags: {
    Environment: environment,
    Application: appName,
    ManagedBy: 'CDK',
  },
});

app.synth();
