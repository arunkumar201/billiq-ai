import { BaseJobData } from '../../interfaces/queue.interface';

/**
 * Email recipient interface
 */
export interface EmailRecipient {
  email: string;
  name?: string;
}

/**
 * Email attachment interface
 */
export interface EmailAttachment {
  filename: string;
  content: string | Buffer;
  contentType?: string;
  encoding?: string;
  cid?: string;
}

/**
 * Email template variables
 */
export interface EmailTemplateVariables {
  [key: string]: string | number | boolean | object;
}

/**
 * Base email job data
 */
export interface BaseEmailJobData extends BaseJobData {
  to: EmailRecipient | EmailRecipient[];
  from?: EmailRecipient;
  cc?: EmailRecipient[];
  bcc?: EmailRecipient[];
  replyTo?: EmailRecipient;
  subject: string;
  priority?: 'high' | 'normal' | 'low';
  tags?: string[];
  trackOpens?: boolean;
  trackClicks?: boolean;
}

/**
 * HTML email job data
 */
export interface HtmlEmailJobData extends BaseEmailJobData {
  html: string;
  text?: string;
  attachments?: EmailAttachment[];
}

/**
 * Template-based email job data
 */
export interface TemplateEmailJobData extends BaseEmailJobData {
  templateId: string;
  templateVariables?: EmailTemplateVariables;
  attachments?: EmailAttachment[];
}

/**
 * Transactional email job data
 */
export interface TransactionalEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_TRANSACTIONAL;
  transactionId?: string;
  userId: string;
}

/**
 * Marketing email job data
 */
export interface MarketingEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_MARKETING;
  campaignId?: string;
  segmentId?: string;
  unsubscribeUrl?: string;
}

/**
 * Notification email job data
 */
export interface NotificationEmailJobData extends HtmlEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_NOTIFICATION;
  notificationType: 'info' | 'warning' | 'error' | 'success';
  actionUrl?: string;
  actionText?: string;
}

/**
 * Welcome email job data
 */
export interface WelcomeEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_WELCOME;
  userId: string;
  userFirstName?: string;
  activationUrl?: string;
}

/**
 * Password reset email job data
 */
export interface PasswordResetEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_PASSWORD_RESET;
  userId: string;
  resetToken: string;
  resetUrl: string;
  expiresAt: Date;
}

/**
 * Verification email job data
 */
export interface VerificationEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_VERIFICATION;
  userId: string;
  verificationToken: string;
  verificationUrl: string;
  verificationType: 'email' | 'phone' | 'account';
}

/**
 * Invoice email job data
 */
export interface InvoiceEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_INVOICE;
  invoiceId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  dueDate: Date;
  downloadUrl?: string;
}

/**
 * Receipt email job data
 */
export interface ReceiptEmailJobData extends TemplateEmailJobData {
  type: typeof import('../../constants/job-types').JOB_TYPES.EMAIL.SEND_RECEIPT;
  transactionId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  items?: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
}

/**
 * Union type for all email job data types
 */
export type EmailJobData =
  | TransactionalEmailJobData
  | MarketingEmailJobData
  | NotificationEmailJobData
  | WelcomeEmailJobData
  | PasswordResetEmailJobData
  | VerificationEmailJobData
  | InvoiceEmailJobData
  | ReceiptEmailJobData
  | HtmlEmailJobData
  | TemplateEmailJobData;

/**
 * Email sending result
 */
export interface EmailSendResult {
  messageId: string;
  accepted: string[];
  rejected: string[];
  pending?: string[];
  response?: string;
  envelope?: {
    from: string;
    to: string[];
  };
}

/**
 * Email service provider interface
 */
export interface EmailServiceProvider {
  sendEmail(data: EmailJobData): Promise<EmailSendResult>;
  validateEmail(email: string): boolean;
  getTemplateContent(
    templateId: string,
    variables?: EmailTemplateVariables,
  ): Promise<{
    subject: string;
    html: string;
    text?: string;
  }>;
}
