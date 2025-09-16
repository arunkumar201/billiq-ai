"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SESStack = void 0;
const aws_cdk_lib_1 = require("aws-cdk-lib");
const iam = __importStar(require("aws-cdk-lib/aws-iam"));
const ses = __importStar(require("aws-cdk-lib/aws-ses"));
const sns = __importStar(require("aws-cdk-lib/aws-sns"));
const snsSubscriptions = __importStar(require("aws-cdk-lib/aws-sns-subscriptions"));
class SESStack extends aws_cdk_lib_1.Stack {
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    configurationSet;
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    emailIdentity;
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    bounceTopic;
    // biome-ignore lint/nursery/useConsistentMemberAccessibility: <explanation>
    complaintTopic;
    constructor(scope, id, props) {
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
            this.complaintTopic.addSubscription(new snsSubscriptions.EmailSubscription(notificationEmail));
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
            new aws_cdk_lib_1.CfnOutput(this, 'DkimRecords', {
                value: 'Check AWS Console for DKIM CNAME records',
                description: 'Add DKIM CNAME records to your DNS configuration',
            });
            new aws_cdk_lib_1.CfnOutput(this, 'MailFromDomain', {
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
    exportValues() {
        // Export configuration set name
        new aws_cdk_lib_1.CfnOutput(this, 'ConfigurationSetName', {
            value: this.configurationSet.configurationSetName,
            exportName: `${this.stackName}-ConfigurationSetName`,
            description: 'SES Configuration Set Name',
        });
        // Export SNS topic ARNs
        new aws_cdk_lib_1.CfnOutput(this, 'BounceTopicArn', {
            value: this.bounceTopic.topicArn,
            exportName: `${this.stackName}-BounceTopicArn`,
            description: 'SNS Topic ARN for bounce notifications',
        });
        new aws_cdk_lib_1.CfnOutput(this, 'ComplaintTopicArn', {
            value: this.complaintTopic.topicArn,
            exportName: `${this.stackName}-ComplaintTopicArn`,
            description: 'SNS Topic ARN for complaint notifications',
        });
        // Export domain identity if created
        if (this.emailIdentity) {
            new aws_cdk_lib_1.CfnOutput(this, 'EmailIdentityName', {
                value: this.emailIdentity.emailIdentityName,
                exportName: `${this.stackName}-EmailIdentityName`,
                description: 'SES Email Identity Name',
            });
        }
    }
}
exports.SESStack = SESStack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VzLXN0YWNrLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vc3JjL3N0YWNrcy9zZXMtc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkNBQTJEO0FBQzNELHlEQUEyQztBQUMzQyx5REFBMkM7QUFDM0MseURBQTJDO0FBQzNDLG9GQUFzRTtBQVV0RSxNQUFhLFFBQVMsU0FBUSxtQkFBSztJQUNqQyw0RUFBNEU7SUFDNUQsZ0JBQWdCLENBQXVCO0lBQ3ZELDRFQUE0RTtJQUM1RCxhQUFhLENBQXFCO0lBQ2xELDRFQUE0RTtJQUM1RCxXQUFXLENBQVk7SUFDdkMsNEVBQTRFO0lBQzVELGNBQWMsQ0FBWTtJQUUxQyxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQW9CO1FBQzVELEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLE1BQU0sRUFBRSxXQUFXLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxpQkFBaUIsRUFBRSxHQUFHLEtBQUssQ0FBQztRQUNsRSxNQUFNLE1BQU0sR0FBRyxXQUFXLEtBQUssTUFBTSxDQUFDO1FBRXRDLDJEQUEyRDtRQUMzRCxJQUFJLENBQUMsV0FBVyxHQUFHLElBQUksR0FBRyxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUUsYUFBYSxFQUFFO1lBQ3BELFNBQVMsRUFBRSxHQUFHLE9BQU8sSUFBSSxXQUFXLGNBQWM7WUFDbEQsV0FBVyxFQUFFLDhCQUE4QixXQUFXLEVBQUU7U0FDekQsQ0FBQyxDQUFDO1FBRUgsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLEdBQUcsQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLGdCQUFnQixFQUFFO1lBQzFELFNBQVMsRUFBRSxHQUFHLE9BQU8sSUFBSSxXQUFXLGlCQUFpQjtZQUNyRCxXQUFXLEVBQUUsaUNBQWlDLFdBQVcsRUFBRTtTQUM1RCxDQUFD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WUFDcEMsS0FBSyxFQUFFLElBQUksQ0FBQyxXQUFXLENBQUMsUUFBUTtZQUNoQyxVQUFVLEVBQUUsR0FBRyxJQUFJLENBQUMsU0FBUyxpQkFBaUI7WUFDOUMsV0FBVyxFQUFFLHdDQUF3QztTQUN0RCxDQUFDLENBQUM7UUFFSCxJQUFJLHVCQUFTLENBQUMsSUFBSSxFQUFFLG1CQUFtQixFQUFFO1lBQ3ZDLEtBQUssRUFBRSxJQUFJLENBQUMsY0FBYyxDQUFDLFFBQVE7WUFDbkMsVUFBVSxFQUFFLEdBQUcsSUFBSSxDQUFDLFNBQVMsb0JBQW9CO1lBQ2pELFdBQVcsRUFBRSwyQ0FBMkM7U0FDekQsQ0FBQyxDQUFDO1FBRUgsb0NBQW9DO1FBQ3BDLElBQUksSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO1lBQ3ZCLElBQUksdUJBQVMsQ0FBQyxJQUFJLEVBQUUsbUJBQW1CLEVBQUU7Z0JBQ3ZDLEtBQUssRUFBRSxJQUFJLENBQUMsYUFBYSxDQUFDLGlCQUFpQjtnQkFDM0MsVUFBVSxFQUFFLEdBQUcsSUFBSSxDQUFDLFNBQVMsb0JBQW9CO2dCQUNqRCxXQUFXLEVBQUUseUJBQXlCO2FBQ3ZDLENBQUMsQ0FBQztRQUNMLENBQUM7SUFDSCxDQUFDO0NBQ0Y7QUF4SkQsNEJBd0pDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ2ZuT3V0cHV0LCBTdGFjaywgU3RhY2tQcm9wcyB9IGZyb20gJ2F3cy1jZGstbGliJztcbmltcG9ydCAqIGFzIGlhbSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtaWFtJztcbmltcG9ydCAqIGFzIHNlcyBmcm9tICdhd3MtY2RrLWxpYi9hd3Mtc2VzJztcbmltcG9ydCAqIGFzIHNucyBmcm9tICdhd3MtY2RrLWxpYi9hd3Mtc25zJztcbmltcG9ydCAqIGFzIHNuc1N1YnNjcmlwdGlvbnMgZnJvbSAnYXdzLWNkay1saWIvYXdzLXNucy1zdWJzY3JpcHRpb25zJztcbmltcG9ydCB7IENvbnN0cnVjdCB9IGZyb20gJ2NvbnN0cnVjdHMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNFU1N0YWNrUHJvcHMgZXh0ZW5kcyBTdGFja1Byb3BzIHtcbiAgZW52aXJvbm1lbnQ6ICdkZXYnIHwgJ3Byb2QnIHwgJ3N0YWdpbmcnO1xuICBhcHBOYW1lOiBzdHJpbmc7XG4gIGRvbWFpbj86IHN0cmluZztcbiAgbm90aWZpY2F0aW9uRW1haWw/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBTRVNTdGFjayBleHRlbmRzIFN0YWNrIHtcbiAgLy8gYmlvbWUtaWdub3JlIGxpbnQvbnVyc2VyeS91c2VDb25zaXN0ZW50TWVtYmVyQWNjZXNzaWJpbGl0eTogPGV4cGxhbmF0aW9uPlxuICBwdWJsaWMgcmVhZG9ubHkgY29uZmlndXJhdGlvblNldDogc2VzLkNvbmZpZ3VyYXRpb25TZXQ7XG4gIC8vIGJpb21lLWlnbm9yZSBsaW50L251cnNlcnkvdXNlQ29uc2lzdGVudE1lbWJlckFjY2Vzc2liaWxpdHk6IDxleHBsYW5hdGlvbj5cbiAgcHVibGljIHJlYWRvbmx5IGVtYWlsSWRlbnRpdHk/OiBzZXMuRW1haWxJZGVudGl0eTtcbiAgLy8gYmlvbWUtaWdub3JlIGxpbnQvbnVyc2VyeS91c2VDb25zaXN0ZW50TWVtYmVyQWNjZXNzaWJpbGl0eTogPGV4cGxhbmF0aW9uPlxuICBwdWJsaWMgcmVhZG9ubHkgYm91bmNlVG9waWM6IHNucy5Ub3BpYztcbiAgLy8gYmlvbWUtaWdub3JlIGxpbnQvbnVyc2VyeS91c2VDb25zaXN0ZW50TWVtYmVyQWNjZXNzaWJpbGl0eTogPGV4cGxhbmF0aW9uPlxuICBwdWJsaWMgcmVhZG9ubHkgY29tcGxhaW50VG9waWM6IHNucy5Ub3BpYztcblxuICBjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wczogU0VTU3RhY2tQcm9wcykge1xuICAgIHN1cGVyKHNjb3BlLCBpZCwgcHJvcHMpO1xuXG4gICAgY29uc3QgeyBlbnZpcm9ubWVudCwgYXBwTmFtZSwgZG9tYWluLCBub3RpZmljYXRpb25FbWFpbCB9ID0gcHJvcHM7XG4gICAgY29uc3QgaXNQcm9kID0gZW52aXJvbm1lbnQgPT09ICdwcm9kJztcblxuICAgIC8vIENyZWF0ZSBTTlMgdG9waWNzIGZvciBib3VuY2UgYW5kIGNvbXBsYWludCBub3RpZmljYXRpb25zXG4gICAgdGhpcy5ib3VuY2VUb3BpYyA9IG5ldyBzbnMuVG9waWModGhpcywgJ0JvdW5jZVRvcGljJywge1xuICAgICAgdG9waWNOYW1lOiBgJHthcHBOYW1lfS0ke2Vudmlyb25tZW50fS1zZXMtYm91bmNlc2AsXG4gICAgICBkaXNwbGF5TmFtZTogYFNFUyBCb3VuY2UgTm90aWZpY2F0aW9ucyAtICR7ZW52aXJvbm1lbnR9YCxcbiAgICB9KTtcblxuICAgIHRoaXMuY29tcGxhaW50VG9waWMgPSBuZXcgc25zLlRvcGljKHRoaXMsICdDb21wbGFpbnRUb3BpYycsIHtcbiAgICAgIHRvcGljTmFtZTogYCR7YXBwTmFtZX0tJHtlbnZpcm9ubWVudH0tc2VzLWNvbXBsYWludHNgLFxuICAgICAgZGlzcGxheU5hbWU6IGBTRVMgQ29tcGxhaW50IE5vdGlmaWNhdGlvbnMgLSAke2Vudmlyb25tZW50fWAsXG4gICAgfSk7XG5cbiAgICAvLyBTdWJzY3JpYmUgdG8gdG9waWNzIGlmIG5vdGlmaWNhdGlvbiBlbWFpbCBpcyBwcm92aWRlZFxuICAgIGlmIChub3RpZmljYXRpb25FbWFpbCkge1xuICAgICAgdGhpcy5ib3VuY2VUb3BpYy5hZGRTdWJzY3JpcHRpb24obmV3IHNuc1N1YnNjcmlwdGlvbnMuRW1haWxTdWJzY3JpcHRpb24obm90aWZpY2F0aW9uRW1haWwpKTtcbiAgICAgIHRoaXMuY29tcGxhaW50VG9waWMuYWRkU3Vic2NyaXB0aW9uKFxuICAgICAgICBuZXcgc25zU3Vic2NyaXB0aW9ucy5FbWFpbFN1YnNjcmlwdGlvbihub3RpZmljYXRpb25FbWFpbCksXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIENyZWF0ZSBDb25maWd1cmF0aW9uIFNldFxuICAgIHRoaXMuY29uZmlndXJhdGlvblNldCA9IG5ldyBzZXMuQ29uZmlndXJhdGlvblNldCh0aGlzLCAnQ29uZmlndXJhdGlvblNldCcsIHtcbiAgICAgIGNvbmZpZ3VyYXRpb25TZXROYW1lOiBgJHthcHBOYW1lfS0ke2Vudmlyb25tZW50fS1kZWZhdWx0YCxcbiAgICAgIHN1cHByZXNzaW9uUmVhc29uczogc2VzLlN1cHByZXNzaW9uUmVhc29ucy5DT01QTEFJTlRTX09OTFksXG4gICAgICB0bHNQb2xpY3k6IHNlcy5Db25maWd1cmF0aW9uU2V0VGxzUG9saWN5LlJFUVVJUkUsXG4gICAgICByZXB1dGF0aW9uTWV0cmljczogaXNQcm9kLFxuICAgIH0pO1xuXG4gICAgLy8gQWRkIGV2ZW50IGRlc3RpbmF0aW9ucyBmb3IgYm91bmNlIGFuZCBjb21wbGFpbnQgdHJhY2tpbmdcbiAgICB0aGlzLmNvbmZpZ3VyYXRpb25TZXQuYWRkRXZlbnREZXN0aW5hdGlvbignQm91bmNlRGVzdGluYXRpb24nLCB7XG4gICAgICBlbmFibGVkOiB0cnVlLFxuICAgICAgZGVzdGluYXRpb246IHNlcy5FdmVudERlc3RpbmF0aW9uLnNuc1RvcGljKHRoaXMuYm91bmNlVG9waWMpLFxuICAgICAgZXZlbnRzOiBbc2VzLkVtYWlsU2VuZGluZ0V2ZW50LkJPVU5DRSwgc2VzLkVtYWlsU2VuZGluZ0V2ZW50LlJFSkVDVF0sXG4gICAgfSk7XG5cbiAgICB0aGlzLmNvbmZpZ3VyYXRpb25TZXQuYWRkRXZlbnREZXN0aW5hdGlvbignQ29tcGxhaW50RGVzdGluYXRpb24nLCB7XG4gICAgICBlbmFibGVkOiB0cnVlLFxuICAgICAgZGVzdGluYXRpb246IHNlcy5FdmVudERlc3RpbmF0aW9uLnNuc1RvcGljKHRoaXMuY29tcGxhaW50VG9waWMpLFxuICAgICAgZXZlbnRzOiBbc2VzLkVtYWlsU2VuZGluZ0V2ZW50LkNPTVBMQUlOVF0sXG4gICAgfSk7XG5cbiAgICAvLyBDcmVhdGUgZG9tYWluIGlkZW50aXR5IGlmIGRvbWFpbiBpcyBwcm92aWRlZFxuICAgIGlmIChkb21haW4pIHtcbiAgICAgIHRoaXMuZW1haWxJZGVudGl0eSA9IG5ldyBzZXMuRW1haWxJZGVudGl0eSh0aGlzLCAnRG9tYWluSWRlbnRpdHknLCB7XG4gICAgICAgIGlkZW50aXR5OiBzZXMuSWRlbnRpdHkuZG9tYWluKGRvbWFpbiksXG4gICAgICAgIG1haWxGcm9tRG9tYWluOiBgbWFpbC4ke2RvbWFpbn1gLFxuICAgICAgICBtYWlsRnJvbUJlaGF2aW9yT25NeEZhaWx1cmU6IHNlcy5NYWlsRnJvbUJlaGF2aW9yT25NeEZhaWx1cmUuVVNFX0RFRkFVTFRfVkFMVUUsXG4gICAgICAgIGRraW1TaWduaW5nOiB0cnVlLFxuICAgICAgICBjb25maWd1cmF0aW9uU2V0OiB0aGlzLmNvbmZpZ3VyYXRpb25TZXQsXG4gICAgICB9KTtcblxuICAgICAgLy8gT3V0cHV0IERLSU0gcmVjb3JkcyBmb3IgZG9tYWluIHZlcmlmaWNhdGlvblxuICAgICAgbmV3IENmbk91dHB1dCh0aGlzLCAnRGtpbVJlY29yZHMnLCB7XG4gICAgICAgIHZhbHVlOiAnQ2hlY2sgQVdTIENvbnNvbGUgZm9yIERLSU0gQ05BTUUgcmVjb3JkcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQWRkIERLSU0gQ05BTUUgcmVjb3JkcyB0byB5b3VyIEROUyBjb25maWd1cmF0aW9uJyxcbiAgICAgIH0pO1xuXG4gICAgICBuZXcgQ2ZuT3V0cHV0KHRoaXMsICdNYWlsRnJvbURvbWFpbicsIHtcbiAgICAgICAgdmFsdWU6IGBtYWlsLiR7ZG9tYWlufWAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnTWFpbCBGUk9NIGRvbWFpbiBmb3IgU1BGIGNvbmZpZ3VyYXRpb24nLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIElBTSBwb2xpY3kgZm9yIHNlbmRpbmcgZW1haWxzXG4gICAgY29uc3Qgc2VuZEVtYWlsUG9saWN5ID0gbmV3IGlhbS5Qb2xpY3lEb2N1bWVudCh7XG4gICAgICBzdGF0ZW1lbnRzOiBbXG4gICAgICAgIG5ldyBpYW0uUG9saWN5U3RhdGVtZW50KHtcbiAgICAgICAgICBlZmZlY3Q6IGlhbS5FZmZlY3QuQUxMT1csXG4gICAgICAgICAgYWN0aW9uczogW1xuICAgICAgICAgICAgJ3NlczpTZW5kRW1haWwnLFxuICAgICAgICAgICAgJ3NlczpTZW5kVGVtcGxhdGVkRW1haWwnLFxuICAgICAgICAgICAgJ3NlczpTZW5kQnVsa1RlbXBsYXRlZEVtYWlsJyxcbiAgICAgICAgICAgICdzZXM6U2VuZFJhd0VtYWlsJyxcbiAgICAgICAgICBdLFxuICAgICAgICAgIHJlc291cmNlczogW1xuICAgICAgICAgICAgYGFybjphd3M6c2VzOiR7dGhpcy5yZWdpb259OiR7dGhpcy5hY2NvdW50fTppZGVudGl0eS8qYCxcbiAgICAgICAgICAgIGBhcm46YXdzOnNlczoke3RoaXMucmVnaW9ufToke3RoaXMuYWNjb3VudH06Y29uZmlndXJhdGlvbi1zZXQvJHt0aGlzLmNvbmZpZ3VyYXRpb25TZXQuY29uZmlndXJhdGlvblNldE5hbWV9YCxcbiAgICAgICAgICBdLFxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IGlhbS5Qb2xpY3lTdGF0ZW1lbnQoe1xuICAgICAgICAgIGVmZmVjdDogaWFtLkVmZmVjdC5BTExPVyxcbiAgICAgICAgICBhY3Rpb25zOiBbXG4gICAgICAgICAgICAnc2VzOkdldEVtYWlsVGVtcGxhdGUnLFxuICAgICAgICAgICAgJ3NlczpDcmVhdGVFbWFpbFRlbXBsYXRlJyxcbiAgICAgICAgICAgICdzZXM6VXBkYXRlRW1haWxUZW1wbGF0ZScsXG4gICAgICAgICAgICAnc2VzOkRlbGV0ZUVtYWlsVGVtcGxhdGUnLFxuICAgICAgICAgICAgJ3NlczpMaXN0RW1haWxUZW1wbGF0ZXMnLFxuICAgICAgICAgIF0sXG4gICAgICAgICAgcmVzb3VyY2VzOiBbJyonXSxcbiAgICAgICAgfSksXG4gICAgICBdLFxuICAgIH0pO1xuXG4gICAgLy8gQ3JlYXRlIElBTSByb2xlIGZvciBhcHBsaWNhdGlvbnMgdG8gc2VuZCBlbWFpbHNcbiAgICBjb25zdCBfc2VzUm9sZSA9IG5ldyBpYW0uUm9sZSh0aGlzLCAnU0VTUm9sZScsIHtcbiAgICAgIHJvbGVOYW1lOiBgJHthcHBOYW1lfS0ke2Vudmlyb25tZW50fS1zZXMtcm9sZWAsXG4gICAgICBhc3N1bWVkQnk6IG5ldyBpYW0uU2VydmljZVByaW5jaXBhbCgnbGFtYmRhLmFtYXpvbmF3cy5jb20nKSxcbiAgICAgIGRlc2NyaXB0aW9uOiAnUm9sZSBmb3Igc2VuZGluZyBlbWFpbHMgdGhyb3VnaCBTRVMnLFxuICAgICAgaW5saW5lUG9saWNpZXM6IHtcbiAgICAgICAgU2VuZEVtYWlsUG9saWN5OiBzZW5kRW1haWxQb2xpY3ksXG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgLy8gRXhwb3J0IHZhbHVlc1xuICAgIHRoaXMuZXhwb3J0VmFsdWVzKCk7XG4gIH1cblxuICBwcml2YXRlIGV4cG9ydFZhbHVlcygpIHtcbiAgICAvLyBFeHBvcnQgY29uZmlndXJhdGlvbiBzZXQgbmFtZVxuICAgIG5ldyBDZm5PdXRwdXQodGhpcywgJ0NvbmZpZ3VyYXRpb25TZXROYW1lJywge1xuICAgICAgdmFsdWU6IHRoaXMuY29uZmlndXJhdGlvblNldC5jb25maWd1cmF0aW9uU2V0TmFtZSxcbiAgICAgIGV4cG9ydE5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1Db25maWd1cmF0aW9uU2V0TmFtZWAsXG4gICAgICBkZXNjcmlwdGlvbjogJ1NFUyBDb25maWd1cmF0aW9uIFNldCBOYW1lJyxcbiAgICB9KTtcblxuICAgIC8vIEV4cG9ydCBTTlMgdG9waWMgQVJOc1xuICAgIG5ldyBDZm5PdXRwdXQodGhpcywgJ0JvdW5jZVRvcGljQXJuJywge1xuICAgICAgdmFsdWU6IHRoaXMuYm91bmNlVG9waWMudG9waWNBcm4sXG4gICAgICBleHBvcnROYW1lOiBgJHt0aGlzLnN0YWNrTmFtZX0tQm91bmNlVG9waWNBcm5gLFxuICAgICAgZGVzY3JpcHRpb246ICdTTlMgVG9waWMgQVJOIGZvciBib3VuY2Ugbm90aWZpY2F0aW9ucycsXG4gICAgfSk7XG5cbiAgICBuZXcgQ2ZuT3V0cHV0KHRoaXMsICdDb21wbGFpbnRUb3BpY0FybicsIHtcbiAgICAgIHZhbHVlOiB0aGlzLmNvbXBsYWludFRvcGljLnRvcGljQXJuLFxuICAgICAgZXhwb3J0TmFtZTogYCR7dGhpcy5zdGFja05hbWV9LUNvbXBsYWludFRvcGljQXJuYCxcbiAgICAgIGRlc2NyaXB0aW9uOiAnU05TIFRvcGljIEFSTiBmb3IgY29tcGxhaW50IG5vdGlmaWNhdGlvbnMnLFxuICAgIH0pO1xuXG4gICAgLy8gRXhwb3J0IGRvbWFpbiBpZGVudGl0eSBpZiBjcmVhdGVkXG4gICAgaWYgKHRoaXMuZW1haWxJZGVudGl0eSkge1xuICAgICAgbmV3IENmbk91dHB1dCh0aGlzLCAnRW1haWxJZGVudGl0eU5hbWUnLCB7XG4gICAgICAgIHZhbHVlOiB0aGlzLmVtYWlsSWRlbnRpdHkuZW1haWxJZGVudGl0eU5hbWUsXG4gICAgICAgIGV4cG9ydE5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1FbWFpbElkZW50aXR5TmFtZWAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU0VTIEVtYWlsIElkZW50aXR5IE5hbWUnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG59XG4iXX0=