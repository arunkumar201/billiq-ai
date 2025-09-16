import { Duration, RemovalPolicy, Stack, StackProps } from 'aws-cdk-lib';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';

export interface S3StackProps extends StackProps {
  environment: 'dev' | 'prod' | 'staging';
  appName: string;
}

export class S3Stack extends Stack {
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly uploadsBucket: s3.Bucket;
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly assetsBucket: s3.Bucket;
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly backupsBucket: s3.Bucket;

  constructor(scope: Construct, id: string, props: S3StackProps) {
    super(scope, id, props);

    const { environment, appName } = props;
    const isProd = environment === 'prod';

    // Uploads bucket for user-uploaded files
    this.uploadsBucket = new s3.Bucket(this, 'UploadsBucket', {
      bucketName: `${appName}-${environment}-uploads`.toLowerCase(),
      versioned: isProd,
      encryption: isProd ? s3.BucketEncryption.KMS_MANAGED : s3.BucketEncryption.S3_MANAGED,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: isProd ? RemovalPolicy.RETAIN : RemovalPolicy.DESTROY,
      autoDeleteObjects: !isProd,
      lifecycleRules: [
        {
          id: 'delete-incomplete-uploads',
          abortIncompleteMultipartUploadAfter: Duration.days(7),
        },
        {
          id: 'transition-old-versions',
          noncurrentVersionTransitions: isProd
            ? [
                {
                  storageClass: s3.StorageClass.INFREQUENT_ACCESS,
                  transitionAfter: Duration.days(30),
                },
                {
                  storageClass: s3.StorageClass.GLACIER,
                  transitionAfter: Duration.days(90),
                },
              ]
            : [],
          noncurrentVersionExpiration: Duration.days(isProd ? 365 : 30),
        },
      ],
      cors: [
        {
          allowedMethods: [
            s3.HttpMethods.GET,
            s3.HttpMethods.PUT,
            s3.HttpMethods.POST,
            s3.HttpMethods.DELETE,
            s3.HttpMethods.HEAD,
          ],
          allowedOrigins: isProd
            ? ['https://billiq-ai.com', 'https://www.billiq-ai.com']
            : ['http://localhost:3000', 'http://localhost:3001'],
          allowedHeaders: ['*'],
          exposedHeaders: ['ETag', 'x-amz-server-side-encryption'],
          maxAge: 3000,
        },
      ],
    });

    this.assetsBucket = new s3.Bucket(this, 'AssetsBucket', {
      bucketName: `${appName}-${environment}-assets`.toLowerCase(),
      versioned: false,
      encryption: s3.BucketEncryption.S3_MANAGED,
      blockPublicAccess: new s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
      removalPolicy: isProd ? RemovalPolicy.RETAIN : RemovalPolicy.DESTROY,
      autoDeleteObjects: !isProd,
      publicReadAccess: true,
      websiteIndexDocument: 'index.html',
      websiteErrorDocument: 'error.html',
      lifecycleRules: [
        {
          id: 'delete-old-assets',
          expiration: Duration.days(isProd ? 90 : 7),
        },
      ],
    });

    this.backupsBucket = new s3.Bucket(this, 'BackupsBucket', {
      bucketName: `${appName}-${environment}-backups`.toLowerCase(),
      versioned: true,
      encryption: s3.BucketEncryption.KMS_MANAGED,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      removalPolicy: RemovalPolicy.RETAIN,
      lifecycleRules: [
        {
          id: 'transition-to-glacier',
          transitions: [
            {
              storageClass: s3.StorageClass.GLACIER,
              transitionAfter: Duration.days(30),
            },
            {
              storageClass: s3.StorageClass.DEEP_ARCHIVE,
              transitionAfter: Duration.days(180),
            },
          ],
        },
      ],
    });

    this.addBucketPolicies();

    this.exportValues();
  }

  private addBucketPolicies() {
    this.uploadsBucket.addToResourcePolicy(
      new iam.PolicyStatement({
        sid: 'DenyInsecureConnections',
        effect: iam.Effect.DENY,
        principals: [new iam.AnyPrincipal()],
        actions: ['s3:*'],
        resources: [this.uploadsBucket.bucketArn, `${this.uploadsBucket.bucketArn}/*`],
        conditions: {
          Bool: {
            'aws:SecureTransport': 'false',
          },
        },
      }),
    );

    this.backupsBucket.addToResourcePolicy(
      new iam.PolicyStatement({
        sid: 'DenyInsecureConnections',
        effect: iam.Effect.DENY,
        principals: [new iam.AnyPrincipal()],
        actions: ['s3:*'],
        resources: [this.backupsBucket.bucketArn, `${this.backupsBucket.bucketArn}/*`],
        conditions: {
          Bool: {
            'aws:SecureTransport': 'false',
          },
        },
      }),
    );
  }

  private exportValues() {
    this.exportValue(this.uploadsBucket.bucketName, {
      name: `${this.stackName}-UploadsBucketName`,
    });

    this.exportValue(this.assetsBucket.bucketName, {
      name: `${this.stackName}-AssetsBucketName`,
    });

    this.exportValue(this.backupsBucket.bucketName, {
      name: `${this.stackName}-BackupsBucketName`,
    });

    this.exportValue(this.uploadsBucket.bucketArn, {
      name: `${this.stackName}-UploadsBucketArn`,
    });

    this.exportValue(this.assetsBucket.bucketArn, {
      name: `${this.stackName}-AssetsBucketArn`,
    });

    this.exportValue(this.backupsBucket.bucketArn, {
      name: `${this.stackName}-BackupsBucketArn`,
    });
  }
}
