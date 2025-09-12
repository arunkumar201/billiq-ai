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
        const isProd = environment === "prod";
        // Create SNS topics for bounce and complaint notifications
        this.bounceTopic = new sns.Topic(this, "BounceTopic", {
            topicName: `${appName}-${environment}-ses-bounces`,
            displayName: `SES Bounce Notifications - ${environment}`,
        });
        this.complaintTopic = new sns.Topic(this, "ComplaintTopic", {
            topicName: `${appName}-${environment}-ses-complaints`,
            displayName: `SES Complaint Notifications - ${environment}`,
        });
        // Subscribe to topics if notification email is provided
        if (notificationEmail) {
            this.bounceTopic.addSubscription(new snsSubscriptions.EmailSubscription(notificationEmail));
            this.complaintTopic.addSubscription(new snsSubscriptions.EmailSubscription(notificationEmail));
        }
        // Create Configuration Set
        this.configurationSet = new ses.ConfigurationSet(this, "ConfigurationSet", {
            configurationSetName: `${appName}-${environment}-default`,
            suppressionReasons: ses.SuppressionReasons.COMPLAINTS_ONLY,
            tlsPolicy: ses.ConfigurationSetTlsPolicy.REQUIRE,
            reputationMetrics: isProd,
        });
        // Add event destinations for bounce and complaint tracking
        this.configurationSet.addEventDestination("BounceDestination", {
            enabled: true,
            destination: ses.EventDestination.snsTopic(this.bounceTopic),
            events: [ses.EmailSendingEvent.BOUNCE, ses.EmailSendingEvent.REJECT],
        });
        this.configurationSet.addEventDestination("ComplaintDestination", {
            enabled: true,
            destination: ses.EventDestination.snsTopic(this.complaintTopic),
            events: [ses.EmailSendingEvent.COMPLAINT],
        });
        // Create domain identity if domain is provided
        if (domain) {
            this.emailIdentity = new ses.EmailIdentity(this, "DomainIdentity", {
                identity: ses.Identity.domain(domain),
                mailFromDomain: `mail.${domain}`,
                mailFromBehaviorOnMxFailure: ses.MailFromBehaviorOnMxFailure.USE_DEFAULT_VALUE,
                dkimSigning: true,
                configurationSet: this.configurationSet,
            });
            // Output DKIM records for domain verification
            new aws_cdk_lib_1.CfnOutput(this, "DkimRecords", {
                value: "Check AWS Console for DKIM CNAME records",
                description: "Add DKIM CNAME records to your DNS configuration",
            });
            new aws_cdk_lib_1.CfnOutput(this, "MailFromDomain", {
                value: `mail.${domain}`,
                description: "Mail FROM domain for SPF configuration",
            });
        }
        // Create IAM policy for sending emails
        const sendEmailPolicy = new iam.PolicyDocument({
            statements: [
                new iam.PolicyStatement({
                    effect: iam.Effect.ALLOW,
                    actions: [
                        "ses:SendEmail",
                        "ses:SendTemplatedEmail",
                        "ses:SendBulkTemplatedEmail",
                        "ses:SendRawEmail",
                    ],
                    resources: [
                        `arn:aws:ses:${this.region}:${this.account}:identity/*`,
                        `arn:aws:ses:${this.region}:${this.account}:configuration-set/${this.configurationSet.configurationSetName}`,
                    ],
                }),
                new iam.PolicyStatement({
                    effect: iam.Effect.ALLOW,
                    actions: [
                        "ses:GetEmailTemplate",
                        "ses:CreateEmailTemplate",
                        "ses:UpdateEmailTemplate",
                        "ses:DeleteEmailTemplate",
                        "ses:ListEmailTemplates",
                    ],
                    resources: ["*"],
                }),
            ],
        });
        // Create IAM role for applications to send emails
        const _sesRole = new iam.Role(this, "SESRole", {
            roleName: `${appName}-${environment}-ses-role`,
            assumedBy: new iam.ServicePrincipal("lambda.amazonaws.com"),
            description: "Role for sending emails through SES",
            inlinePolicies: {
                SendEmailPolicy: sendEmailPolicy,
            },
        });
        // Export values
        this.exportValues();
    }
    exportValues() {
        // Export configuration set name
        new aws_cdk_lib_1.CfnOutput(this, "ConfigurationSetName", {
            value: this.configurationSet.configurationSetName,
            exportName: `${this.stackName}-ConfigurationSetName`,
            description: "SES Configuration Set Name",
        });
        // Export SNS topic ARNs
        new aws_cdk_lib_1.CfnOutput(this, "BounceTopicArn", {
            value: this.bounceTopic.topicArn,
            exportName: `${this.stackName}-BounceTopicArn`,
            description: "SNS Topic ARN for bounce notifications",
        });
        new aws_cdk_lib_1.CfnOutput(this, "ComplaintTopicArn", {
            value: this.complaintTopic.topicArn,
            exportName: `${this.stackName}-ComplaintTopicArn`,
            description: "SNS Topic ARN for complaint notifications",
        });
        // Export domain identity if created
        if (this.emailIdentity) {
            new aws_cdk_lib_1.CfnOutput(this, "EmailIdentityName", {
                value: this.emailIdentity.emailIdentityName,
                exportName: `${this.stackName}-EmailIdentityName`,
                description: "SES Email Identity Name",
            });
        }
    }
}
exports.SESStack = SESStack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VzLXN0YWNrLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vc3JjL3N0YWNrcy9zZXMtc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkNBQXlEO0FBQ3pELHlEQUEyQztBQUMzQyx5REFBMkM7QUFDM0MseURBQTJDO0FBQzNDLG9GQUFzRTtBQVV0RSxNQUFhLFFBQVMsU0FBUSxtQkFBSztJQUNsQyw0RUFBNEU7SUFDNUQsZ0JBQWdCLENBQXVCO0lBQ3ZELDRFQUE0RTtJQUM1RCxhQUFhLENBQXFCO0lBQ2pELDRFQUE0RTtJQUM3RCxXQUFXLENBQVk7SUFDdEMsNEVBQTRFO0lBQzdELGNBQWMsQ0FBWTtJQUUxQyxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQW9CO1FBQzdELEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLE1BQU0sRUFBRSxXQUFXLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxpQkFBaUIsRUFBRSxHQUFHLEtBQUssQ0FBQztRQUNsRSxNQUFNLE1BQU0sR0FBRyxXQUFXLEtBQUssTUFBTSxDQUFDO1FBRXRDLDJEQUEyRDtRQUMzRCxJQUFJLENBQUMsV0FBVyxHQUFHLElBQUksR0FBRyxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUUsYUFBYSxFQUFFO1lBQ3JELFNBQVMsRUFBRSxHQUFHLE9BQU8sSUFBSSxXQUFXLGNBQWM7WUFDbEQsV0FBVyxFQUFFLDhCQUE4QixXQUFXLEVBQUU7U0FDeEQsQ0FBQyxDQUFDO1FBRUgsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLEdBQUcsQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLGdCQUFnQixFQUFFO1lBQzNELFNBQVMsRUFBRSxHQUFHLE9BQU8sSUFBSSxXQUFXLGlCQUFpQjtZQUNyRCxXQUFXLEVBQUUsaUNBQWlDLFdBQVcsRUFBRTtTQUMzRCxDQUFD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RTtZQUNyQyxLQUFLLEVBQUUsSUFBSSxDQUFDLFdBQVcsQ0FBQyxRQUFRO1lBQ2hDLFVBQVUsRUFBRSxHQUFHLElBQUksQ0FBQyxTQUFTLGlCQUFpQjtZQUM5QyxXQUFXLEVBQUUsd0NBQXdDO1NBQ3JELENBQUMsQ0FBQztRQUVILElBQUksdUJBQVMsQ0FBQyxJQUFJLEVBQUUsbUJBQW1CLEVBQUU7WUFDeEMsS0FBSyxFQUFFLElBQUksQ0FBQyxjQUFjLENBQUMsUUFBUTtZQUNuQyxVQUFVLEVBQUUsR0FBRyxJQUFJLENBQUMsU0FBUyxvQkFBb0I7WUFDakQsV0FBVyxFQUFFLDJDQUEyQztTQUN4RCxDQUFDLENBQUM7UUFFSCxvQ0FBb0M7UUFDcEMsSUFBSSxJQUFJLENBQUMsYUFBYSxFQUFFLENBQUM7WUFDeEIsSUFBSSx1QkFBUyxDQUFDLElBQUksRUFBRSxtQkFBbUIsRUFBRTtnQkFDeEMsS0FBSyxFQUFFLElBQUksQ0FBQyxhQUFhLENBQUMsaUJBQWlCO2dCQUMzQyxVQUFVLEVBQUUsR0FBRyxJQUFJLENBQUMsU0FBUyxvQkFBb0I7Z0JBQ2pELFdBQVcsRUFBRSx5QkFBeUI7YUFDdEMsQ0FBQyxDQUFDO1FBQ0osQ0FBQztJQUNGLENBQUM7Q0FDRDtBQTVKRCw0QkE0SkMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDZm5PdXRwdXQsU3RhY2ssU3RhY2tQcm9wcyB9IGZyb20gJ2F3cy1jZGstbGliJztcbmltcG9ydCAqIGFzIGlhbSBmcm9tICdhd3MtY2RrLWxpYi9hd3MtaWFtJztcbmltcG9ydCAqIGFzIHNlcyBmcm9tICdhd3MtY2RrLWxpYi9hd3Mtc2VzJztcbmltcG9ydCAqIGFzIHNucyBmcm9tICdhd3MtY2RrLWxpYi9hd3Mtc25zJztcbmltcG9ydCAqIGFzIHNuc1N1YnNjcmlwdGlvbnMgZnJvbSAnYXdzLWNkay1saWIvYXdzLXNucy1zdWJzY3JpcHRpb25zJztcbmltcG9ydCB7IENvbnN0cnVjdCB9IGZyb20gJ2NvbnN0cnVjdHMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNFU1N0YWNrUHJvcHMgZXh0ZW5kcyBTdGFja1Byb3BzIHtcbiAgZW52aXJvbm1lbnQ6ICdkZXYnIHwgJ3Byb2QnIHwgJ3N0YWdpbmcnO1xuICBhcHBOYW1lOiBzdHJpbmc7XG4gIGRvbWFpbj86IHN0cmluZztcbiAgbm90aWZpY2F0aW9uRW1haWw/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBTRVNTdGFjayBleHRlbmRzIFN0YWNrIHtcblx0Ly8gYmlvbWUtaWdub3JlIGxpbnQvbnVyc2VyeS91c2VDb25zaXN0ZW50TWVtYmVyQWNjZXNzaWJpbGl0eTogPGV4cGxhbmF0aW9uPlxuXHRwdWJsaWMgcmVhZG9ubHkgY29uZmlndXJhdGlvblNldDogc2VzLkNvbmZpZ3VyYXRpb25TZXQ7XG5cdC8vIGJpb21lLWlnbm9yZSBsaW50L251cnNlcnkvdXNlQ29uc2lzdGVudE1lbWJlckFjY2Vzc2liaWxpdHk6IDxleHBsYW5hdGlvbj5cblx0cHVibGljIHJlYWRvbmx5IGVtYWlsSWRlbnRpdHk/OiBzZXMuRW1haWxJZGVudGl0eTtcbiAgLy8gYmlvbWUtaWdub3JlIGxpbnQvbnVyc2VyeS91c2VDb25zaXN0ZW50TWVtYmVyQWNjZXNzaWJpbGl0eTogPGV4cGxhbmF0aW9uPlxuXHRwdWJsaWMgcmVhZG9ubHkgYm91bmNlVG9waWM6IHNucy5Ub3BpYztcbiAgLy8gYmlvbWUtaWdub3JlIGxpbnQvbnVyc2VyeS91c2VDb25zaXN0ZW50TWVtYmVyQWNjZXNzaWJpbGl0eTogPGV4cGxhbmF0aW9uPlxuXHRwdWJsaWMgcmVhZG9ubHkgY29tcGxhaW50VG9waWM6IHNucy5Ub3BpYztcblxuXHRjb25zdHJ1Y3RvcihzY29wZTogQ29uc3RydWN0LCBpZDogc3RyaW5nLCBwcm9wczogU0VTU3RhY2tQcm9wcykge1xuXHRcdHN1cGVyKHNjb3BlLCBpZCwgcHJvcHMpO1xuXG5cdFx0Y29uc3QgeyBlbnZpcm9ubWVudCwgYXBwTmFtZSwgZG9tYWluLCBub3RpZmljYXRpb25FbWFpbCB9ID0gcHJvcHM7XG5cdFx0Y29uc3QgaXNQcm9kID0gZW52aXJvbm1lbnQgPT09IFwicHJvZFwiO1xuXG5cdFx0Ly8gQ3JlYXRlIFNOUyB0b3BpY3MgZm9yIGJvdW5jZSBhbmQgY29tcGxhaW50IG5vdGlmaWNhdGlvbnNcblx0XHR0aGlzLmJvdW5jZVRvcGljID0gbmV3IHNucy5Ub3BpYyh0aGlzLCBcIkJvdW5jZVRvcGljXCIsIHtcblx0XHRcdHRvcGljTmFtZTogYCR7YXBwTmFtZX0tJHtlbnZpcm9ubWVudH0tc2VzLWJvdW5jZXNgLFxuXHRcdFx0ZGlzcGxheU5hbWU6IGBTRVMgQm91bmNlIE5vdGlmaWNhdGlvbnMgLSAke2Vudmlyb25tZW50fWAsXG5cdFx0fSk7XG5cblx0XHR0aGlzLmNvbXBsYWludFRvcGljID0gbmV3IHNucy5Ub3BpYyh0aGlzLCBcIkNvbXBsYWludFRvcGljXCIsIHtcblx0XHRcdHRvcGljTmFtZTogYCR7YXBwTmFtZX0tJHtlbnZpcm9ubWVudH0tc2VzLWNvbXBsYWludHNgLFxuXHRcdFx0ZGlzcGxheU5hbWU6IGBTRVMgQ29tcGxhaW50IE5vdGlmaWNhdGlvbnMgLSAke2Vudmlyb25tZW50fWAsXG5cdFx0fSk7XG5cblx0XHQvLyBTdWJzY3JpYmUgdG8gdG9waWNzIGlmIG5vdGlmaWNhdGlvbiBlbWFpbCBpcyBwcm92aWRlZFxuXHRcdGlmIChub3RpZmljYXRpb25FbWFpbCkge1xuXHRcdFx0dGhpcy5ib3VuY2VUb3BpYy5hZGRTdWJzY3JpcHRpb24oXG5cdFx0XHRcdG5ldyBzbnNTdWJzY3JpcHRpb25zLkVtYWlsU3Vic2NyaXB0aW9uKG5vdGlmaWNhdGlvbkVtYWlsKVxuXHRcdFx0KTtcblx0XHRcdHRoaXMuY29tcGxhaW50VG9waWMuYWRkU3Vic2NyaXB0aW9uKFxuXHRcdFx0XHRuZXcgc25zU3Vic2NyaXB0aW9ucy5FbWFpbFN1YnNjcmlwdGlvbihub3RpZmljYXRpb25FbWFpbClcblx0XHRcdCk7XG5cdFx0fVxuXG5cdFx0Ly8gQ3JlYXRlIENvbmZpZ3VyYXRpb24gU2V0XG5cdFx0dGhpcy5jb25maWd1cmF0aW9uU2V0ID0gbmV3IHNlcy5Db25maWd1cmF0aW9uU2V0KHRoaXMsIFwiQ29uZmlndXJhdGlvblNldFwiLCB7XG5cdFx0XHRjb25maWd1cmF0aW9uU2V0TmFtZTogYCR7YXBwTmFtZX0tJHtlbnZpcm9ubWVudH0tZGVmYXVsdGAsXG5cdFx0XHRzdXBwcmVzc2lvblJlYXNvbnM6IHNlcy5TdXBwcmVzc2lvblJlYXNvbnMuQ09NUExBSU5UU19PTkxZLFxuXHRcdFx0dGxzUG9saWN5OiBzZXMuQ29uZmlndXJhdGlvblNldFRsc1BvbGljeS5SRVFVSVJFLFxuXHRcdFx0cmVwdXRhdGlvbk1ldHJpY3M6IGlzUHJvZCxcblx0XHR9KTtcblxuXHRcdC8vIEFkZCBldmVudCBkZXN0aW5hdGlvbnMgZm9yIGJvdW5jZSBhbmQgY29tcGxhaW50IHRyYWNraW5nXG5cdFx0dGhpcy5jb25maWd1cmF0aW9uU2V0LmFkZEV2ZW50RGVzdGluYXRpb24oXCJCb3VuY2VEZXN0aW5hdGlvblwiLCB7XG5cdFx0XHRlbmFibGVkOiB0cnVlLFxuXHRcdFx0ZGVzdGluYXRpb246IHNlcy5FdmVudERlc3RpbmF0aW9uLnNuc1RvcGljKHRoaXMuYm91bmNlVG9waWMpLFxuXHRcdFx0ZXZlbnRzOiBbc2VzLkVtYWlsU2VuZGluZ0V2ZW50LkJPVU5DRSwgc2VzLkVtYWlsU2VuZGluZ0V2ZW50LlJFSkVDVF0sXG5cdFx0fSk7XG5cblx0XHR0aGlzLmNvbmZpZ3VyYXRpb25TZXQuYWRkRXZlbnREZXN0aW5hdGlvbihcIkNvbXBsYWludERlc3RpbmF0aW9uXCIsIHtcblx0XHRcdGVuYWJsZWQ6IHRydWUsXG5cdFx0XHRkZXN0aW5hdGlvbjogc2VzLkV2ZW50RGVzdGluYXRpb24uc25zVG9waWModGhpcy5jb21wbGFpbnRUb3BpYyksXG5cdFx0XHRldmVudHM6IFtzZXMuRW1haWxTZW5kaW5nRXZlbnQuQ09NUExBSU5UXSxcblx0XHR9KTtcblxuXHRcdC8vIENyZWF0ZSBkb21haW4gaWRlbnRpdHkgaWYgZG9tYWluIGlzIHByb3ZpZGVkXG5cdFx0aWYgKGRvbWFpbikge1xuXHRcdFx0dGhpcy5lbWFpbElkZW50aXR5ID0gbmV3IHNlcy5FbWFpbElkZW50aXR5KHRoaXMsIFwiRG9tYWluSWRlbnRpdHlcIiwge1xuXHRcdFx0XHRpZGVudGl0eTogc2VzLklkZW50aXR5LmRvbWFpbihkb21haW4pLFxuXHRcdFx0XHRtYWlsRnJvbURvbWFpbjogYG1haWwuJHtkb21haW59YCxcblx0XHRcdFx0bWFpbEZyb21CZWhhdmlvck9uTXhGYWlsdXJlOlxuXHRcdFx0XHRcdHNlcy5NYWlsRnJvbUJlaGF2aW9yT25NeEZhaWx1cmUuVVNFX0RFRkFVTFRfVkFMVUUsXG5cdFx0XHRcdGRraW1TaWduaW5nOiB0cnVlLFxuXHRcdFx0XHRjb25maWd1cmF0aW9uU2V0OiB0aGlzLmNvbmZpZ3VyYXRpb25TZXQsXG5cdFx0XHR9KTtcblxuXHRcdFx0Ly8gT3V0cHV0IERLSU0gcmVjb3JkcyBmb3IgZG9tYWluIHZlcmlmaWNhdGlvblxuXHRcdFx0bmV3IENmbk91dHB1dCh0aGlzLCBcIkRraW1SZWNvcmRzXCIsIHtcblx0XHRcdFx0dmFsdWU6IFwiQ2hlY2sgQVdTIENvbnNvbGUgZm9yIERLSU0gQ05BTUUgcmVjb3Jkc1wiLFxuXHRcdFx0XHRkZXNjcmlwdGlvbjogXCJBZGQgREtJTSBDTkFNRSByZWNvcmRzIHRvIHlvdXIgRE5TIGNvbmZpZ3VyYXRpb25cIixcblx0XHRcdH0pO1xuXG5cdFx0XHRuZXcgQ2ZuT3V0cHV0KHRoaXMsIFwiTWFpbEZyb21Eb21haW5cIiwge1xuXHRcdFx0XHR2YWx1ZTogYG1haWwuJHtkb21haW59YCxcblx0XHRcdFx0ZGVzY3JpcHRpb246IFwiTWFpbCBGUk9NIGRvbWFpbiBmb3IgU1BGIGNvbmZpZ3VyYXRpb25cIixcblx0XHRcdH0pO1xuXHRcdH1cblxuXHRcdC8vIENyZWF0ZSBJQU0gcG9saWN5IGZvciBzZW5kaW5nIGVtYWlsc1xuXHRcdGNvbnN0IHNlbmRFbWFpbFBvbGljeSA9IG5ldyBpYW0uUG9saWN5RG9jdW1lbnQoe1xuXHRcdFx0c3RhdGVtZW50czogW1xuXHRcdFx0XHRuZXcgaWFtLlBvbGljeVN0YXRlbWVudCh7XG5cdFx0XHRcdFx0ZWZmZWN0OiBpYW0uRWZmZWN0LkFMTE9XLFxuXHRcdFx0XHRcdGFjdGlvbnM6IFtcblx0XHRcdFx0XHRcdFwic2VzOlNlbmRFbWFpbFwiLFxuXHRcdFx0XHRcdFx0XCJzZXM6U2VuZFRlbXBsYXRlZEVtYWlsXCIsXG5cdFx0XHRcdFx0XHRcInNlczpTZW5kQnVsa1RlbXBsYXRlZEVtYWlsXCIsXG5cdFx0XHRcdFx0XHRcInNlczpTZW5kUmF3RW1haWxcIixcblx0XHRcdFx0XHRdLFxuXHRcdFx0XHRcdHJlc291cmNlczogW1xuXHRcdFx0XHRcdFx0YGFybjphd3M6c2VzOiR7dGhpcy5yZWdpb259OiR7dGhpcy5hY2NvdW50fTppZGVudGl0eS8qYCxcblx0XHRcdFx0XHRcdGBhcm46YXdzOnNlczoke3RoaXMucmVnaW9ufToke3RoaXMuYWNjb3VudH06Y29uZmlndXJhdGlvbi1zZXQvJHt0aGlzLmNvbmZpZ3VyYXRpb25TZXQuY29uZmlndXJhdGlvblNldE5hbWV9YCxcblx0XHRcdFx0XHRdLFxuXHRcdFx0XHR9KSxcblx0XHRcdFx0bmV3IGlhbS5Qb2xpY3lTdGF0ZW1lbnQoe1xuXHRcdFx0XHRcdGVmZmVjdDogaWFtLkVmZmVjdC5BTExPVyxcblx0XHRcdFx0XHRhY3Rpb25zOiBbXG5cdFx0XHRcdFx0XHRcInNlczpHZXRFbWFpbFRlbXBsYXRlXCIsXG5cdFx0XHRcdFx0XHRcInNlczpDcmVhdGVFbWFpbFRlbXBsYXRlXCIsXG5cdFx0XHRcdFx0XHRcInNlczpVcGRhdGVFbWFpbFRlbXBsYXRlXCIsXG5cdFx0XHRcdFx0XHRcInNlczpEZWxldGVFbWFpbFRlbXBsYXRlXCIsXG5cdFx0XHRcdFx0XHRcInNlczpMaXN0RW1haWxUZW1wbGF0ZXNcIixcblx0XHRcdFx0XHRdLFxuXHRcdFx0XHRcdHJlc291cmNlczogW1wiKlwiXSxcblx0XHRcdFx0fSksXG5cdFx0XHRdLFxuXHRcdH0pO1xuXG5cdFx0Ly8gQ3JlYXRlIElBTSByb2xlIGZvciBhcHBsaWNhdGlvbnMgdG8gc2VuZCBlbWFpbHNcblx0XHQgY29uc3QgX3Nlc1JvbGUgPSBuZXcgaWFtLlJvbGUodGhpcywgXCJTRVNSb2xlXCIsIHtcblx0XHRcdHJvbGVOYW1lOiBgJHthcHBOYW1lfS0ke2Vudmlyb25tZW50fS1zZXMtcm9sZWAsXG5cdFx0XHRhc3N1bWVkQnk6IG5ldyBpYW0uU2VydmljZVByaW5jaXBhbChcImxhbWJkYS5hbWF6b25hd3MuY29tXCIpLFxuXHRcdFx0ZGVzY3JpcHRpb246IFwiUm9sZSBmb3Igc2VuZGluZyBlbWFpbHMgdGhyb3VnaCBTRVNcIixcblx0XHRcdGlubGluZVBvbGljaWVzOiB7XG5cdFx0XHRcdFNlbmRFbWFpbFBvbGljeTogc2VuZEVtYWlsUG9saWN5LFxuXHRcdFx0fSxcblx0XHR9KTtcblxuXG5cdFx0Ly8gRXhwb3J0IHZhbHVlc1xuXHRcdHRoaXMuZXhwb3J0VmFsdWVzKCk7XG5cdH1cblxuXHRwcml2YXRlIGV4cG9ydFZhbHVlcygpIHtcblx0XHQvLyBFeHBvcnQgY29uZmlndXJhdGlvbiBzZXQgbmFtZVxuXHRcdG5ldyBDZm5PdXRwdXQodGhpcywgXCJDb25maWd1cmF0aW9uU2V0TmFtZVwiLCB7XG5cdFx0XHR2YWx1ZTogdGhpcy5jb25maWd1cmF0aW9uU2V0LmNvbmZpZ3VyYXRpb25TZXROYW1lLFxuXHRcdFx0ZXhwb3J0TmFtZTogYCR7dGhpcy5zdGFja05hbWV9LUNvbmZpZ3VyYXRpb25TZXROYW1lYCxcblx0XHRcdGRlc2NyaXB0aW9uOiBcIlNFUyBDb25maWd1cmF0aW9uIFNldCBOYW1lXCIsXG5cdFx0fSk7XG5cblx0XHQvLyBFeHBvcnQgU05TIHRvcGljIEFSTnNcblx0XHRuZXcgQ2ZuT3V0cHV0KHRoaXMsIFwiQm91bmNlVG9waWNBcm5cIiwge1xuXHRcdFx0dmFsdWU6IHRoaXMuYm91bmNlVG9waWMudG9waWNBcm4sXG5cdFx0XHRleHBvcnROYW1lOiBgJHt0aGlzLnN0YWNrTmFtZX0tQm91bmNlVG9waWNBcm5gLFxuXHRcdFx0ZGVzY3JpcHRpb246IFwiU05TIFRvcGljIEFSTiBmb3IgYm91bmNlIG5vdGlmaWNhdGlvbnNcIixcblx0XHR9KTtcblxuXHRcdG5ldyBDZm5PdXRwdXQodGhpcywgXCJDb21wbGFpbnRUb3BpY0FyblwiLCB7XG5cdFx0XHR2YWx1ZTogdGhpcy5jb21wbGFpbnRUb3BpYy50b3BpY0Fybixcblx0XHRcdGV4cG9ydE5hbWU6IGAke3RoaXMuc3RhY2tOYW1lfS1Db21wbGFpbnRUb3BpY0FybmAsXG5cdFx0XHRkZXNjcmlwdGlvbjogXCJTTlMgVG9waWMgQVJOIGZvciBjb21wbGFpbnQgbm90aWZpY2F0aW9uc1wiLFxuXHRcdH0pO1xuXG5cdFx0Ly8gRXhwb3J0IGRvbWFpbiBpZGVudGl0eSBpZiBjcmVhdGVkXG5cdFx0aWYgKHRoaXMuZW1haWxJZGVudGl0eSkge1xuXHRcdFx0bmV3IENmbk91dHB1dCh0aGlzLCBcIkVtYWlsSWRlbnRpdHlOYW1lXCIsIHtcblx0XHRcdFx0dmFsdWU6IHRoaXMuZW1haWxJZGVudGl0eS5lbWFpbElkZW50aXR5TmFtZSxcblx0XHRcdFx0ZXhwb3J0TmFtZTogYCR7dGhpcy5zdGFja05hbWV9LUVtYWlsSWRlbnRpdHlOYW1lYCxcblx0XHRcdFx0ZGVzY3JpcHRpb246IFwiU0VTIEVtYWlsIElkZW50aXR5IE5hbWVcIixcblx0XHRcdH0pO1xuXHRcdH1cblx0fVxufVxuIl19