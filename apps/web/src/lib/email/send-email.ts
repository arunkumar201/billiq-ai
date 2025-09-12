import { emailService } from "./email-service";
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
  return await emailService.sendEmail("forgot-password", {
    to,
    subject,
    firstName,
    token,
    url,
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
  return await emailService.sendEmail("email-verification", {
    to,
    subject,
    firstName,
    token,
    url,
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

  return await emailService.sendEmail("magic-link-signin", {
    to,
    subject,
    firstName,
    token: safeToken,
    url,
  });
}
