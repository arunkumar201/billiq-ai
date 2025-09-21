import { AwsResponse } from './common';

export interface EmailRecipient {
  email: string;
  data?: Record<string, unknown>;
  name?: string;
}

export interface EmailAttachment {
  filename: string;
  content: Buffer | string;
  contentType: string;
  contentId?: string;
}

export interface EmailOptions {
  to: string | string[] | EmailRecipient[];
  cc?: string | string[] | EmailRecipient[];
  bcc?: string | string[] | EmailRecipient[];
  from?: string;
  replyTo?: string | string[];
  subject: string;
  html?: string;
  text?: string;
  attachments?: EmailAttachment[];
  configurationSet?: string;
  tags?: Array<{ name: string; value: string }>;
  metadata?: Record<string, string>;
  returnPath?: string;
  returnPathArn?: string;
  sourceArn?: string;
}

export interface TemplatedEmailOptions {
  to: string | string[] | EmailRecipient[];
  cc?: string | string[] | EmailRecipient[];
  bcc?: string | string[] | EmailRecipient[];
  from?: string;
  replyTo?: string | string[];
  template: string;
  templateData: Record<string, unknown>;
  attachments?: EmailAttachment[];
  configurationSet?: string;
  tags?: Array<{ name: string; value: string }>;
  metadata?: Record<string, string>;
  returnPath?: string;
  returnPathArn?: string;
  sourceArn?: string;
}

export interface EmailTemplate {
  name: string;
  subject: string;
  html?: string;
  text?: string;
  description?: string;
  defaultTemplateData?: Record<string, unknown>;
}

export interface EmailSendResult {
  messageId: string;
  envelope?: {
    from: string;
    to: string[];
  };
  accepted: string[];
  rejected: string[];
  pending?: string[];
  response?: string;
}

export interface BulkEmailSendResult {
  successful: Array<{ email: string; messageId: string }>;
  failed: Array<{ email: string; error: string }>;
}

export type VerificationStatus =
  | 'Pending'
  | 'Success'
  | 'Failed'
  | 'TemporaryFailure'
  | 'NotStarted';

export interface ISESClient {
  sendEmail(options: EmailOptions): Promise<AwsResponse<EmailSendResult>>;

  sendTemplatedEmail(options: TemplatedEmailOptions): Promise<AwsResponse<EmailSendResult>>;

  sendBulkTemplatedEmail(
    options: Omit<TemplatedEmailOptions, 'to'> & {
      recipients: Array<{ email: string; data: Record<string, unknown> }>;
    },
  ): Promise<AwsResponse<BulkEmailSendResult>>;

  createTemplate(template: EmailTemplate): Promise<AwsResponse<void>>;

  updateTemplate(template: EmailTemplate): Promise<AwsResponse<void>>;

  getTemplate(templateName: string): Promise<AwsResponse<EmailTemplate | null>>;

  deleteTemplate(templateName: string): Promise<AwsResponse<void>>;

  verifyEmailIdentity(email: string): Promise<AwsResponse<void>>;

  verifyDomainIdentity(domain: string): Promise<AwsResponse<{ verificationToken: string }>>;

  listIdentities(type?: 'EmailAddress' | 'Domain'): Promise<AwsResponse<string[]>>;

  getVerificationStatus(
    identities: string[],
  ): Promise<AwsResponse<Map<string, VerificationStatus>>>;

  createConfigurationSet(name: string): Promise<AwsResponse<void>>;
}
