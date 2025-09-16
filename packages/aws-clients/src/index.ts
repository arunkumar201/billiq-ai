export * as S3 from "@aws-sdk/client-s3";
export * as SES from "@aws-sdk/client-ses";
import { s3ClientFactory } from "./clients/s3-client";
import { sesClientFactory } from "./clients/ses-client";
import { configFactory } from "./config/config-factory";

export { configFactory, ConfigFactory } from "./config/config-factory";
export * from "./types/config";

export { s3ClientFactory, type S3ClientFactory } from "./clients/s3-client";
export type {
  S3DownloadOptions,
  S3ListOptions,
  S3SignedUrlOptions,
  S3UploadOptions,
} from "./clients/s3-client";

export { sesClientFactory, type SESClientFactory } from "./clients/ses-client";
export type {
  BulkEmailRecipient,
  BulkTemplatedEmailOptions,
  EmailOptions,
  EmailTemplate,
  TemplatedEmailOptions,
} from "./clients/ses-client";

export function initializeAWSClients(environment: "dev" | "prod" | "staging" = "dev") {
  const config = configFactory.createConfig(environment);

  return {
    config,
    s3: s3ClientFactory,
    ses: sesClientFactory,
  };
}
