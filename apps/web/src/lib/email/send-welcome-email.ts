import { emailService } from "./email-service";

export async function sendWelcomeEmail({
  to,
  subject,
  firstName,
  dashboardUrl,
}: {
  to: string;
  subject: string;
  firstName: string;
  dashboardUrl: string;
}) {
  return await emailService.sendEmail("welcome", {
    to,
    subject,
    firstName,
    dashboardUrl,
    url: dashboardUrl, // For compatibility with EmailData interface
  });
}
