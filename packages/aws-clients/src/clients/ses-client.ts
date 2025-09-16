import type { BulkEmailDestinationStatus } from "@aws-sdk/client-ses";
import {
  CreateConfigurationSetCommand,
  CreateTemplateCommand,
  DeleteTemplateCommand,
  Destination,
  GetIdentityVerificationAttributesCommand,
  GetTemplateCommand,
  ListIdentitiesCommand,
  MessageTag,
  SESClient,
  SESClientConfig,
  SendBulkTemplatedEmailCommand,
  SendBulkTemplatedEmailCommandInput,
  SendEmailCommand,
  SendEmailCommandInput,
  SendTemplatedEmailCommand,
  SendTemplatedEmailCommandInput,
  UpdateTemplateCommand,
  VerifyDomainIdentityCommand,
  VerifyEmailIdentityCommand,
} from "@aws-sdk/client-ses";
import { configFactory } from "../config/config-factory";

export interface EmailOptions {
  to: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  from?: string;
  replyTo?: string | string[];
  subject: string;
  html?: string;
  text?: string;
  configurationSet?: string;
  tags?: Array<{ name: string; value: string }>;
}

export interface TemplatedEmailOptions {
  to: string | string[];
  cc?: string | string[];
  bcc?: string | string[];
  from?: string;
  replyTo?: string | string[];
  template: string;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  templateData: Record<string, any>;
  configurationSet?: string;
  tags?: Array<{ name: string; value: string }>;
}

export interface BulkEmailRecipient {
  email: string;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  templateData?: Record<string, any>;
  replacementTags?: Array<{ name: string; value: string }>;
}

export interface BulkTemplatedEmailOptions {
  from?: string;
  replyTo?: string | string[];
  template: string;
  recipients: BulkEmailRecipient[];
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  defaultTemplateData?: Record<string, any>;
  configurationSet?: string;
  defaultTags?: Array<{ name: string; value: string }>;
}

export interface EmailTemplate {
  name: string;
  subject: string;
  html?: string;
  text?: string;
}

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

  private normalizeEmails(emails: string | string[]): string[] {
    return Array.isArray(emails) ? emails : [emails];
  }

  private createDestination(
    to: string | string[],
    cc?: string | string[],
    bcc?: string | string[],
  ): Destination {
    return {
      ToAddresses: this.normalizeEmails(to),
      CcAddresses: cc ? this.normalizeEmails(cc) : undefined,
      BccAddresses: bcc ? this.normalizeEmails(bcc) : undefined,
    };
  }

  private createTags(tags?: Array<{ name: string; value: string }>): MessageTag[] | undefined {
    if (!tags || tags.length === 0) return undefined;
    return tags.map((tag) => ({
      Name: tag.name,
      Value: tag.value,
    }));
  }

  async sendEmail(options: EmailOptions): Promise<{ messageId: string }> {
    const config = configFactory.getConfig();
    const fromEmail = options.from || config.ses.defaultFromEmail;

    if (!fromEmail) {
      throw new Error("From email is required");
    }

    if (!options.html && !options.text) {
      throw new Error("Either HTML or text content is required");
    }

    const input: SendEmailCommandInput = {
      Source: fromEmail,
      Destination: this.createDestination(options.to, options.cc, options.bcc),
      Message: {
        Subject: {
          Data: options.subject,
          Charset: "UTF-8",
        },
        Body: {
          Html: options.html
            ? {
                Data: options.html,
                Charset: "UTF-8",
              }
            : undefined,
          Text: options.text
            ? {
                Data: options.text,
                Charset: "UTF-8",
              }
            : undefined,
        },
      },
      ReplyToAddresses: options.replyTo ? this.normalizeEmails(options.replyTo) : undefined,
      ConfigurationSetName:
        options.configurationSet || config.naming.getSESConfigSetName("default"),
      Tags: this.createTags(options.tags),
    };

    const command = new SendEmailCommand(input);
    const response = await this.getClient().send(command);

    return {
      messageId: response.MessageId!,
    };
  }

  async sendTemplatedEmail(options: TemplatedEmailOptions): Promise<{ messageId: string }> {
    const config = configFactory.getConfig();
    const fromEmail = options.from || config.ses.defaultFromEmail;

    if (!fromEmail) {
      throw new Error("From email is required");
    }

    const input: SendTemplatedEmailCommandInput = {
      Source: fromEmail,
      Destination: this.createDestination(options.to, options.cc, options.bcc),
      Template: options.template,
      TemplateData: JSON.stringify(options.templateData),
      ReplyToAddresses: options.replyTo ? this.normalizeEmails(options.replyTo) : undefined,
      ConfigurationSetName:
        options.configurationSet || config.naming.getSESConfigSetName("default"),
      Tags: this.createTags(options.tags),
    };

    const command = new SendTemplatedEmailCommand(input);
    const response = await this.getClient().send(command);

    return {
      messageId: response.MessageId!,
    };
  }

  async sendBulkTemplatedEmail(options: BulkTemplatedEmailOptions): Promise<{
    successful: Array<{ email: string; messageId: string }>;
    failed: Array<{ email: string; error: string }>;
  }> {
    const config = configFactory.getConfig();
    const fromEmail = options.from || config.ses.defaultFromEmail;

    if (!fromEmail) {
      throw new Error("From email is required");
    }

    const input: SendBulkTemplatedEmailCommandInput = {
      Source: fromEmail,
      Template: options.template,
      DefaultTemplateData: options.defaultTemplateData
        ? JSON.stringify(options.defaultTemplateData)
        : undefined,
      Destinations: options.recipients.map((recipient) => ({
        Destination: {
          ToAddresses: [recipient.email],
        },
        ReplacementTemplateData: recipient.templateData
          ? JSON.stringify(recipient.templateData)
          : undefined,
        ReplacementTags: this.createTags(recipient.replacementTags),
      })),
      ReplyToAddresses: options.replyTo ? this.normalizeEmails(options.replyTo) : undefined,
      ConfigurationSetName:
        options.configurationSet || config.naming.getSESConfigSetName("default"),
      DefaultTags: this.createTags(options.defaultTags),
    };

    const command = new SendBulkTemplatedEmailCommand(input);
    const response = await this.getClient().send(command);

    const successful: Array<{ email: string; messageId: string }> = [];
    const failed: Array<{ email: string; error: string }> = [];

    response.Status?.forEach((status: BulkEmailDestinationStatus, index: number) => {
      const email = options.recipients[index].email;
      if (status.Status === "Success" && status.MessageId) {
        successful.push({ email, messageId: status.MessageId });
      } else {
        failed.push({ email, error: status.Error || "Unknown error" });
      }
    });

    return { successful, failed };
  }

  async createTemplate(template: EmailTemplate): Promise<void> {
    const command = new CreateTemplateCommand({
      Template: {
        TemplateName: template.name,
        SubjectPart: template.subject,
        HtmlPart: template.html,
        TextPart: template.text,
      },
    });
    await this.getClient().send(command);
  }

  async updateTemplate(template: EmailTemplate): Promise<void> {
    const command = new UpdateTemplateCommand({
      Template: {
        TemplateName: template.name,
        SubjectPart: template.subject,
        HtmlPart: template.html,
        TextPart: template.text,
      },
    });
    await this.getClient().send(command);
  }

  async getTemplate(templateName: string): Promise<EmailTemplate | null> {
    try {
      const command = new GetTemplateCommand({
        TemplateName: templateName,
      });
      const response = await this.getClient().send(command);

      const tpl = response.Template;
      if (!tpl) {
        return null;
      }

      return {
        name: tpl.TemplateName || templateName,
        subject: tpl.SubjectPart || "",
        html: tpl.HtmlPart,
        text: tpl.TextPart,
      };
    } catch (error) {
      console.log("🚀 ~ SESClientFactory ~ getTemplate ~ error:", error);
      return null;
    }
  }

  async deleteTemplate(templateName: string): Promise<void> {
    const command = new DeleteTemplateCommand({
      TemplateName: templateName,
    });
    await this.getClient().send(command);
  }

  async verifyEmailIdentity(email: string): Promise<void> {
    const command = new VerifyEmailIdentityCommand({
      EmailAddress: email,
    });
    await this.getClient().send(command);
  }

  async verifyDomainIdentity(domain: string): Promise<{ verificationToken: string }> {
    const command = new VerifyDomainIdentityCommand({
      Domain: domain,
    });
    const response = await this.getClient().send(command);
    return {
      verificationToken: response.VerificationToken!,
    };
  }

  async listIdentities(type?: "EmailAddress" | "Domain"): Promise<string[]> {
    const command = new ListIdentitiesCommand({
      IdentityType: type,
      MaxItems: 1000,
    });
    const response = await this.getClient().send(command);
    return response.Identities || [];
  }

  async getVerificationStatus(
    identities: string[],
  ): Promise<Map<string, "Pending" | "Success" | "Failed" | "TemporaryFailure" | "NotStarted">> {
    const command = new GetIdentityVerificationAttributesCommand({
      Identities: identities,
    });
    const response = await this.getClient().send(command);

    const statusMap = new Map<
      string,
      "Pending" | "Success" | "Failed" | "TemporaryFailure" | "NotStarted"
    >();

    if (response.VerificationAttributes) {
      // biome-ignore lint/complexity/noForEach: <explanation>
      Object.entries(response.VerificationAttributes).forEach(([identity, attributes]) => {
        // biome-ignore lint/suspicious/noExplicitAny: <explanation>
        statusMap.set(identity, attributes.VerificationStatus as any);
      });
    }

    return statusMap;
  }

  async createConfigurationSet(name: string): Promise<void> {
    const command = new CreateConfigurationSetCommand({
      ConfigurationSet: {
        Name: name,
      },
    });
    await this.getClient().send(command);
  }

  reset(): void {
    this.client = null;
  }
}

export const sesClientFactory = SESClientFactory.getInstance();
