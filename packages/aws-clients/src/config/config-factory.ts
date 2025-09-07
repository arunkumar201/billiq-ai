import { ClientConfig, Environment, ResourceNaming } from '../types/config';

export class ConfigFactory {
  private static instance: ConfigFactory;
  private config: ClientConfig | null = null;

  private constructor() {}

  static getInstance(): ConfigFactory {
    if (!ConfigFactory.instance) {
      ConfigFactory.instance = new ConfigFactory();
    }
    return ConfigFactory.instance;
  }

  createConfig(environment: Environment = 'dev'): ClientConfig {
    if (this.config) {
      return this.config;
    }

    const region = process.env.AWS_REGION || 'us-east-1';
    const appName = process.env.APP_NAME || 'billiq-ai';

    const naming: ResourceNaming = {
      getS3BucketName: (baseName: string) => 
        `${appName}-${environment}-${baseName}`.toLowerCase(),
      
      getSESConfigSetName: (baseName: string) =>
        `${appName}-${environment}-${baseName}`,
      
      getSESIdentityName: (email: string) =>
        environment === 'prod' ? email : `${environment}.${email}`,
      
      getResourceArn: (service: string, resource: string) => {
        const accountId = process.env.AWS_ACCOUNT_ID || '000000000000';
        return `arn:aws:${service}:${region}:${accountId}:${resource}`;
      }
    };

    this.config = {
      aws: {
        region,
        environment,
        credentials: this.getCredentials(),
      },
      s3: {
        bucketPrefix: `${appName}-${environment}`,
        publicAccessBlock: environment === 'prod',
        versioning: environment === 'prod',
        encryption: environment === 'prod' ? 'aws:kms' : 'AES256',
        kmsKeyId: process.env.AWS_KMS_KEY_ID,
      },
      ses: {
        configurationSetPrefix: `${appName}-${environment}`,
        identityPrefix: `${appName}-${environment}`,
        sandboxMode: environment !== 'prod',
        defaultFromEmail: process.env.DEFAULT_FROM_EMAIL,
      },
      naming,
    };

    return this.config;
  }

  private getCredentials() {
    if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
      return {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        sessionToken: process.env.AWS_SESSION_TOKEN,
      };
    }
    // Will use default credential provider chain
    return undefined;
  }

  getConfig(): ClientConfig {
    if (!this.config) {
      throw new Error('Configuration not initialized. Call createConfig first.');
    }
    return this.config;
  }

  reset(): void {
    this.config = null;
  }
}

export const configFactory = ConfigFactory.getInstance();
