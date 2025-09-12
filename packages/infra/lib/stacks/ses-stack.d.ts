import { Stack, StackProps } from 'aws-cdk-lib';
import * as ses from 'aws-cdk-lib/aws-ses';
import * as sns from 'aws-cdk-lib/aws-sns';
import { Construct } from 'constructs';
export interface SESStackProps extends StackProps {
    environment: 'dev' | 'prod' | 'staging';
    appName: string;
    domain?: string;
    notificationEmail?: string;
}
export declare class SESStack extends Stack {
    readonly configurationSet: ses.ConfigurationSet;
    readonly emailIdentity?: ses.EmailIdentity;
    readonly bounceTopic: sns.Topic;
    readonly complaintTopic: sns.Topic;
    constructor(scope: Construct, id: string, props: SESStackProps);
    private exportValues;
}
