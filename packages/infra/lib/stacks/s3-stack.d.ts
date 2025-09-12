import { Stack, StackProps } from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';
export interface S3StackProps extends StackProps {
    environment: 'dev' | 'prod' | 'staging';
    appName: string;
}
export declare class S3Stack extends Stack {
    readonly uploadsBucket: s3.Bucket;
    readonly assetsBucket: s3.Bucket;
    readonly backupsBucket: s3.Bucket;
    constructor(scope: Construct, id: string, props: S3StackProps);
    private addBucketPolicies;
    private exportValues;
}
