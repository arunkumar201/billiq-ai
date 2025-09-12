import {
  configFactory,
  s3ClientFactory,
  sesClientFactory,
  type S3ClientFactory,
  type SESClientFactory,
} from '@billiq-ai/aws-clients';

import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvVars } from '../../config/env';

@Injectable()
export class AwsService implements OnModuleInit {
  private s3!: S3ClientFactory;
  private ses!: SESClientFactory;
  private awsLogger: Logger;

  constructor(private readonly configService: ConfigService<EnvVars>) {
    this.awsLogger = new Logger(AwsService.name);
  }

  onModuleInit() {
    const nodeEnv = this.configService.get('NODE_ENV');
    const env = nodeEnv === 'production' ? 'prod' : nodeEnv === 'test' ? 'dev' : 'dev';

    // Initialize the shared config once. The package reads env vars internally.
    configFactory.createConfig(env);

    // Store factories for reuse
    this.s3 = s3ClientFactory;
    this.ses = sesClientFactory;
    this.awsLogger.log('AWS Service initialized');
  }

  get s3Client(): ReturnType<S3ClientFactory['getClient']> {
    return this.s3.getClient();
  }

  get sesClient(): ReturnType<SESClientFactory['getClient']> {
    return this.ses.getClient();
  }

  async getSignedS3Url(params: {
    key: string;
    bucket?: string;
    expiresIn?: number;
    operation?: 'getObject' | 'putObject';
  }) {
    return this.s3.getSignedUrl({
      key: params.key,
      bucket: params.bucket,
      expiresIn: params.expiresIn,
      operation: params.operation,
    });
  }
}
