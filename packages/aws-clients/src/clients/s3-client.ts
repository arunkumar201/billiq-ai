import { Readable } from "node:stream";
import {
  CreateBucketCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  GetObjectCommandInput,
  HeadBucketCommand,
  ListObjectsV2Command,
  ListObjectsV2CommandInput,
  PutBucketEncryptionCommand,
  PutBucketVersioningCommand,
  PutObjectCommand,
  PutObjectCommandInput,
  PutPublicAccessBlockCommand,
  S3Client,
  S3ClientConfig,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { configFactory } from "../config/config-factory";

export interface S3UploadOptions {
  bucket?: string;
  key: string;
  body: string | Buffer | Uint8Array | Readable;
  contentType?: string;
  metadata?: Record<string, string>;
  acl?: "private" | "public-read" | "public-read-write";
  serverSideEncryption?: "AES256" | "aws:kms";
  sseKMSKeyId?: string;
  tagging?: string;
}

export interface S3DownloadOptions {
  bucket?: string;
  key: string;
  versionId?: string;
}

export interface S3ListOptions {
  bucket?: string;
  prefix?: string;
  maxKeys?: number;
  continuationToken?: string;
  delimiter?: string;
}

export interface S3SignedUrlOptions {
  bucket?: string;
  key: string;
  expiresIn?: number; // seconds
  operation?: "getObject" | "putObject";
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

  async upload(options: S3UploadOptions): Promise<{ etag?: string; versionId?: string }> {
    const config = configFactory.getConfig();
    const bucket = options.bucket || config.naming.getS3BucketName("uploads");

    const input: PutObjectCommandInput = {
      Bucket: bucket,
      Key: options.key,
      Body: options.body,
      ContentType: options.contentType,
      Metadata: options.metadata,
      ACL: options.acl,
      ServerSideEncryption: options.serverSideEncryption || config.s3.encryption,
      SSEKMSKeyId: options.sseKMSKeyId || config.s3.kmsKeyId,
      Tagging: options.tagging,
    };

    const command = new PutObjectCommand(input);
    const response = await this.getClient().send(command);

    return {
      etag: response.ETag,
      versionId: response.VersionId,
    };
  }

  async download(options: S3DownloadOptions): Promise<{
    body: Readable | ReadableStream | Blob;
    contentType?: string;
    contentLength?: number;
    etag?: string;
    lastModified?: Date;
    metadata?: Record<string, string>;
  }> {
    const config = configFactory.getConfig();
    const bucket = options.bucket || config.naming.getS3BucketName("uploads");

    const input: GetObjectCommandInput = {
      Bucket: bucket,
      Key: options.key,
      VersionId: options.versionId,
    };

    const command = new GetObjectCommand(input);
    const response = await this.getClient().send(command);

    return {
      body: response.Body as Readable,
      contentType: response.ContentType,
      contentLength: response.ContentLength,
      etag: response.ETag,
      lastModified: response.LastModified,
      metadata: response.Metadata,
    };
  }

  async delete(bucket: string, key: string, versionId?: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
      VersionId: versionId,
    });
    await this.getClient().send(command);
  }

  async list(options: S3ListOptions): Promise<{
    objects: Array<{
      key: string;
      size: number;
      lastModified: Date;
      etag?: string;
      storageClass?: string;
    }>;
    isTruncated: boolean;
    nextContinuationToken?: string;
  }> {
    const config = configFactory.getConfig();
    const bucket = options.bucket || config.naming.getS3BucketName("uploads");

    const input: ListObjectsV2CommandInput = {
      Bucket: bucket,
      Prefix: options.prefix,
      MaxKeys: options.maxKeys || 1000,
      ContinuationToken: options.continuationToken,
      Delimiter: options.delimiter,
    };

    const command = new ListObjectsV2Command(input);
    const response = await this.getClient().send(command);

    return {
      objects: (response.Contents || []).map((obj) => ({
        key: obj.Key!,
        size: obj.Size!,
        lastModified: obj.LastModified!,
        etag: obj.ETag,
        storageClass: obj.StorageClass,
      })),
      isTruncated: response.IsTruncated || false,
      nextContinuationToken: response.NextContinuationToken,
    };
  }

  async getSignedUrl(options: S3SignedUrlOptions): Promise<string> {
    const config = configFactory.getConfig();
    const bucket = options.bucket || config.naming.getS3BucketName("uploads");

    let command: PutObjectCommand | GetObjectCommand;
    if (options.operation === "putObject") {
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

  async createBucket(bucketName: string): Promise<void> {
    const config = configFactory.getConfig();

    // Check if bucket exists
    try {
      await this.getClient().send(new HeadBucketCommand({ Bucket: bucketName }));
      console.log(`Bucket ${bucketName} already exists`);
      return;
    } catch (error) {
      console.log("🚀 ~ S3ClientFactory ~ createBucket ~ error:", error);
    }

    // Create bucket
    await this.getClient().send(
      new CreateBucketCommand({
        Bucket: bucketName,
        ACL: "private",
      }),
    );

    // Apply versioning if configured
    if (config.s3.versioning) {
      await this.getClient().send(
        new PutBucketVersioningCommand({
          Bucket: bucketName,
          VersioningConfiguration: {
            Status: "Enabled",
          },
        }),
      );
    }

    // Apply encryption
    if (config.s3.encryption) {
      await this.getClient().send(
        new PutBucketEncryptionCommand({
          Bucket: bucketName,
          ServerSideEncryptionConfiguration: {
            Rules: [
              {
                ApplyServerSideEncryptionByDefault: {
                  SSEAlgorithm: config.s3.encryption,
                  KMSMasterKeyID: config.s3.kmsKeyId,
                },
              },
            ],
          },
        }),
      );
    }

    // Apply public access block
    if (config.s3.publicAccessBlock) {
      await this.getClient().send(
        new PutPublicAccessBlockCommand({
          Bucket: bucketName,
          PublicAccessBlockConfiguration: {
            BlockPublicAcls: true,
            BlockPublicPolicy: true,
            IgnorePublicAcls: true,
            RestrictPublicBuckets: true,
          },
        }),
      );
    }
  }

  reset(): void {
    this.client = null;
  }
}

export const s3ClientFactory = S3ClientFactory.getInstance();
