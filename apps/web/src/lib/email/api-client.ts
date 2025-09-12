import { env } from "@/env";

export interface SendEmailRequest {
  to: string;
  subject: string;
  templateId: string;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  templateData: Record<string, any>;
  from?: string;
  replyTo?: string;
}

export interface EmailResponse {
  success: boolean;
  message: string;
  jobId?: string;
}

class EmailApiClient {
  private readonly baseUrl: string;
  private readonly bearerToken: string;

  constructor() {
    this.baseUrl = env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";
    this.bearerToken = env.EMAIL_API_TOKEN || "your-bearer-token";
  }

  private async makeRequest(endpoint: string, data: unknown): Promise<EmailResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/email/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.bearerToken}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Email API error (${endpoint}):`, error);
      return {
        success: false,
        message: `Failed to send email: ${error instanceof Error ? error.message : "Unknown error"}`,
      };
    }
  }

  async sendEmail(request: SendEmailRequest): Promise<EmailResponse> {
    return this.makeRequest("send", request);
  }

  async sendVerificationEmail(data: {
    email: string;
    firstName: string;
    token: string;
    url: string;
  }): Promise<EmailResponse> {
    return this.makeRequest("send-verification", data);
  }

  async sendPasswordResetEmail(data: {
    email: string;
    firstName: string;
    token: string;
    url: string;
  }): Promise<EmailResponse> {
    return this.makeRequest("send-password-reset", data);
  }

  async sendMagicLinkEmail(data: {
    email: string;
    firstName: string;
    token: string;
    url: string;
  }): Promise<EmailResponse> {
    return this.makeRequest("send-magic-link", data);
  }

  async sendWelcomeEmail(data: {
    email: string;
    firstName: string;
    dashboardUrl: string;
  }): Promise<EmailResponse> {
    return this.makeRequest("send-welcome", data);
  }
}

export const emailApiClient = new EmailApiClient();
