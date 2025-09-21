import { SESClient, SESClientConfig } from '@aws-sdk/client-ses';
import { configFactory } from '../config/config-factory';

export class SESClientFactory {
  private static instance: SESClientFactory;
  private client: SESClient | null = null;

  private constructor() {}

  static getInstance(): SESClientFactory {
    if (!SESClientFactory.instance) {
      SESClientFactory.instance = new SESClientFactory();
    }
    return SESClientFactory.instance;
  }

  getClient(): SESClient {
    if (!this.client) {
      const config = configFactory.getConfig();
      const clientConfig: SESClientConfig = {
        region: config.aws.region,
      };

      if (config.aws.credentials) {
        clientConfig.credentials = config.aws.credentials;
      }

      this.client = new SESClient(clientConfig);
    }
    return this.client;
  }
  reset(): void {
    this.client = null;
  }
}

export const sesClientFactory = SESClientFactory.getInstance();
