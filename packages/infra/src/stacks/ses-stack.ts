import { CfnOutput, Stack, StackProps } from 'aws-cdk-lib';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as ses from 'aws-cdk-lib/aws-ses';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as snsSubscriptions from 'aws-cdk-lib/aws-sns-subscriptions';
import { Construct } from 'constructs';

export interface SESStackProps extends StackProps {
  environment: 'dev' | 'prod' | 'staging';
  appName: string;
  domain?: string;
  notificationEmail?: string;
}

export class SESStack extends Stack {
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly configurationSet: ses.ConfigurationSet;
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly emailIdentity?: ses.EmailIdentity;
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly bounceTopic: sns.Topic;
  // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
  public readonly complaintTopic: sns.Topic;

  constructor(scope: Construct, id: string, props: SESStackProps) {
    super(scope, id, props);

    const { environment, appName, domain, notificationEmail } = props;
    const isProd = environment === 'prod';

    // Create SNS topics for bounce and complaint notifications
    this.bounceTopic = new sns.Topic(this, 'BounceTopic', {
      topicName: `${appName}-${environment}-ses-bounces`,
      displayName: `SES Bounce Notifications - ${environment}`,
    });

    this.complaintTopic = new sns.Topic(this, 'ComplaintTopic', {
      topicName: `${appName}-${environment}-ses-complaints`,
      displayName: `SES Complaint Notifications - ${environment}`,
    });

    // Subscribe to topics if notification email is provided
    if (notificationEmail) {
      this.bounceTopic.addSubscription(new snsSubscriptions.EmailSubscription(notificationEmail));
      this.complaintTopic.addSubscription(
        new snsSubscriptions.EmailSubscription(notificationEmail),
      );
    }

    // Create Configuration Set
    this.configurationSet = new ses.ConfigurationSet(this, 'ConfigurationSet', {
      configurationSetName: `${appName}-${environment}-default`,
      suppressionReasons: ses.SuppressionReasons.COMPLAINTS_ONLY,
      tlsPolicy: ses.ConfigurationSetTlsPolicy.REQUIRE,
      reputationMetrics: isProd,
    });

    // Add event destinations for bounce and complaint tracking
    this.configurationSet.addEventDestination('BounceDestination', {
      enabled: true,
      destination: ses.EventDestination.snsTopic(this.bounceTopic),
      events: [ses.EmailSendingEvent.BOUNCE, ses.EmailSendingEvent.REJECT],
    });

    this.configurationSet.addEventDestination('ComplaintDestination', {
      enabled: true,
      destination: ses.EventDestination.snsTopic(this.complaintTopic),
      events: [ses.EmailSendingEvent.COMPLAINT],
    });

    // Create domain identity if domain is provided
    if (domain) {
      this.emailIdentity = new ses.EmailIdentity(this, 'DomainIdentity', {
        identity: ses.Identity.domain(domain),
        mailFromDomain: `mail.${domain}`,
        mailFromBehaviorOnMxFailure: ses.MailFromBehaviorOnMxFailure.USE_DEFAULT_VALUE,
        dkimSigning: true,
        configurationSet: this.configurationSet,
      });

      // Output DKIM records for domain verification
      new CfnOutput(this, 'DkimRecords', {
        value: 'Check AWS Console for DKIM CNAME records',
        description: 'Add DKIM CNAME records to your DNS configuration',
      });

      new CfnOutput(this, 'MailFromDomain', {
        value: `mail.${domain}`,
        description: 'Mail FROM domain for SPF configuration',
      });
    }

    // Create IAM policy for sending emails
    const sendEmailPolicy = new iam.PolicyDocument({
      statements: [
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'ses:SendEmail',
            'ses:SendTemplatedEmail',
            'ses:SendBulkTemplatedEmail',
            'ses:SendRawEmail',
          ],
          resources: [
            `arn:aws:ses:${this.region}:${this.account}:identity/*`,
            `arn:aws:ses:${this.region}:${this.account}:configuration-set/${this.configurationSet.configurationSetName}`,
          ],
        }),
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'ses:GetEmailTemplate',
            'ses:CreateEmailTemplate',
            'ses:UpdateEmailTemplate',
            'ses:DeleteEmailTemplate',
            'ses:ListEmailTemplates',
          ],
          resources: ['*'],
        }),
      ],
    });

    // Create IAM role for applications to send emails
    const _sesRole = new iam.Role(this, 'SESRole', {
      roleName: `${appName}-${environment}-ses-role`,
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
      description: 'Role for sending emails through SES',
      inlinePolicies: {
        SendEmailPolicy: sendEmailPolicy,
      },
    });

    // Export values
    this.exportValues();
  }

  private exportValues() {
    // Export configuration set name
    new CfnOutput(this, 'ConfigurationSetName', {
      value: this.configurationSet.configurationSetName,
      exportName: `${this.stackName}-ConfigurationSetName`,
      description: 'SES Configuration Set Name',
    });

    // Export SNS topic ARNs
    new CfnOutput(this, 'BounceTopicArn', {
      value: this.bounceTopic.topicArn,
      exportName: `${this.stackName}-BounceTopicArn`,
      description: 'SNS Topic ARN for bounce notifications',
    });

    new CfnOutput(this, 'ComplaintTopicArn', {
      value: this.complaintTopic.topicArn,
      exportName: `${this.stackName}-ComplaintTopicArn`,
      description: 'SNS Topic ARN for complaint notifications',
    });

    // Export domain identity if created
    if (this.emailIdentity) {
      new CfnOutput(this, 'EmailIdentityName', {
        value: this.emailIdentity.emailIdentityName,
        exportName: `${this.stackName}-EmailIdentityName`,
        description: 'SES Email Identity Name',
      });
    }
  }
}
