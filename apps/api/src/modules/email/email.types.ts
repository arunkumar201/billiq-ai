export interface EmailSendResult {
  messageId: string;
  accepted: string[];
  rejected: string[];
}

export interface EmailRecipient {
  email: string;
  name?: string;
}

export interface EmailSendOptions {
  to: string | string[];
  from?: string;
  subject: string;
  templateType: string;
  templateData?: Record<string, any>;
  replyTo?: string;
}

export interface TemplateData {
  [key: string]: string | number | boolean | string[] | object;
}
