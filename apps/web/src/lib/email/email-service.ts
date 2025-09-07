import {
  EmailTemplateForgotPassword,
  EmailTemplateMagicLink,
  EmailTemplateVerification,
} from "@/components/email-templates";
import { env } from "@/env";
import React from "react";
import { resend } from "./index";

interface EmailData {
  to: string;
  subject: string;
  firstName: string;
  token?: string;
  url: string;
  dashboardUrl?: string;
}

class EmailService {
  private async sendViaAPI(templateType: string, data: EmailData) {
    console.log(
      "🚀 ~ EmailService ~ sendViaAPI ~ env.NEXT_PUBLIC_API_URL:",
      env.NEXT_PUBLIC_API_URL,
    );
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/email/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.EMAIL_API_TOKEN}`,
      },
      body: JSON.stringify({
        to: data.to,
        subject: data.subject,
        templateType,
        templateData: {
          email: data.to,
          firstName: data.firstName,
          token: data.token,
          url: data.url,
          dashboardUrl: data.dashboardUrl,
          supportEmail: env.SUPPORT_EMAIL,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`API email failed: ${response.statusText}`);
    }

    return await response.json();
  }

  private async sendViaResend(templateType: string, data: EmailData) {
    // biome-ignore lint/suspicious/noExplicitAny: React component props
    let ReactComponent: React.ComponentType<any>;

    switch (templateType) {
      case "email-verification":
        ReactComponent = EmailTemplateVerification;
        break;
      case "forgot-password":
        ReactComponent = EmailTemplateForgotPassword;
        break;
      case "magic-link-signin":
        ReactComponent = EmailTemplateMagicLink;
        break;
      default:
        throw new Error(`Unsupported template type for Resend: ${templateType}`);
    }

    return await resend.emails.send({
      from: env.EMAIL_FROM,
      to: data.to,
      subject: data.subject,
      react: React.createElement(ReactComponent, {
        email: data.to,
        firstName: data.firstName,
        token: data.token || "",
        url: data.url,
        webUrl: env.NEXT_PUBLIC_WEB_URL,
      }),
    });
  }

  async sendEmail(templateType: string, data: EmailData) {
    try {
      if (env.USE_EMAIL_API) {
        return await this.sendViaAPI(templateType, data);
      }
      return await this.sendViaResend(templateType, data);
    } catch (error) {
      console.error("Primary email service failed, attempting fallback:", error);

      // Fallback mechanism
      try {
        if (env.USE_EMAIL_API) {
          return await this.sendViaResend(templateType, data);
        }
        return await this.sendViaAPI(templateType, data);
      } catch (fallbackError) {
        console.error("Both email services failed:", fallbackError);
        throw new Error("All email services failed");
      }
    }
  }
}

export const emailService = new EmailService();
