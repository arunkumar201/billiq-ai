export type Environment = "dev" | "prod" | "staging";

export interface AWSConfig {
  region: string;
  environment: Environment;
  credentials?: {
    accessKeyId: string;
    secretAccessKey: string;
    sessionToken?: string;
  };
}

export interface S3Config {
  bucketPrefix: string;
  defaultBucket?: string;
  publicAccessBlock?: boolean;
  versioning?: boolean;
  encryption?: "AES256" | "aws:kms";
  kmsKeyId?: string;
}

export interface SESConfig {
  configurationSetPrefix: string;
  defaultFromEmail?: string;
  sandboxMode?: boolean;
  identityPrefix: string;
}

export interface ResourceNaming {
  getS3BucketName: (baseName: string) => string;
  getSESConfigSetName: (baseName: string) => string;
  getSESIdentityName: (email: string) => string;
  getResourceArn: (service: string, resource: string) => string;
}

export interface ClientConfig {
  aws: AWSConfig;
  s3: S3Config;
  ses: SESConfig;
  naming: ResourceNaming;
}
