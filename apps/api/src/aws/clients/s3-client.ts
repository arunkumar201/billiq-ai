import { GetObjectCommand, PutObjectCommand, S3Client, S3ClientConfig } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { configFactory } from '../config/config-factory';

export interface S3SignedUrlOptions {
  bucket?: string;
  key: string;
  expiresIn?: number;
  operation?: 'getObject' | 'putObject';
}

export class S3ClientFactory {
  private static instance: S3ClientFactory;
  private client: S3Client | null = null;

  private constructor() {}

  static getInstance(): S3ClientFactory {
    if (!S3ClientFactory.instance) {
      S3ClientFactory.instance = new S3ClientFactory();
    }
    return S3ClientFactory.instance;
  }

  getClient(): S3Client {
    if (!this.client) {
      const config = configFactory.getConfig();
      const clientConfig: S3ClientConfig = {
        region: config.aws.region,
      };

      if (config.aws.credentials) {
        clientConfig.credentials = config.aws.credentials;
      }

      this.client = new S3Client(clientConfig);
    }
    return this.client;
  }

  async getSignedUrl(options: S3SignedUrlOptions): Promise<string> {
    const config = configFactory.getConfig();
    const bucket = options.bucket || config.naming.getS3BucketName('uploads');

    let command: PutObjectCommand | GetObjectCommand;
    if (options.operation === 'putObject') {
      command = new PutObjectCommand({
        Bucket: bucket,
        Key: options.key,
      });
    } else {
      command = new GetObjectCommand({
        Bucket: bucket,
        Key: options.key,
      });
    }

    return await getSignedUrl(this.getClient(), command, {
      expiresIn: options.expiresIn || 3600, // default 1 hour
    });
  }

  reset(): void {
    this.client = null;
  }
}

export const s3ClientFactory = S3ClientFactory.getInstance();
