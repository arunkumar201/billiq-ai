import {
  EmailTemplateForgotPassword,
  EmailTemplateMagicLink,
  EmailTemplateVerification,
} from "@/components/email-templates";
import { env } from "@/env";
import { resend } from "./index";
export async function sendForgotPasswordMagicLinkEmail({
  to,
  subject,
  firstName,
  token,
  url,
}: {
  to: string;
  subject: string;
  firstName: string;
  token: string;
  url: string;
}) {
  return await resend.emails.send({
    from: env.EMAIL_FROM,
    to,
    subject,
    react: EmailTemplateForgotPassword({
      email: to,
      firstName,
      token,
      url,
      webUrl: env.NEXT_PUBLIC_WEB_URL,
    }),
  });
}

export async function sendVerificationEmail({
  to,
  subject,
  firstName,
  token,
  url,
}: {
  to: string;
  subject: string;
  firstName: string;
  token: string;
  url: string;
}) {
  return await resend.emails.send({
    from: env.EMAIL_FROM,
    to,
    subject,
    react: EmailTemplateVerification({
      email: to,
      firstName,
      token,
      url,
      webUrl: env.NEXT_PUBLIC_WEB_URL,
    }),
  });
}

export async function sendMagicLinkEmail({
  to,
  subject,
  firstName,
  token,
  url,
}: {
  to: string;
  subject: string;
  firstName: string;
  token: string | undefined;
  url: string;
}) {
  const safeToken = token || "magic-link-token";

  return await resend.emails.send({
    from: env.EMAIL_FROM,
    to,
    subject,
    react: EmailTemplateMagicLink({
      email: to,
      firstName,
      token: safeToken,
      url,
      webUrl: env.NEXT_PUBLIC_WEB_URL,
    }),
  });
}
