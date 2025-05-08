import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

interface Props {
  firstName: string;
  token: string;
  url: string;
  email: string;
  webUrl: string;
  supportEmail?: string;
}

export default function ForgotPassword({
  firstName = "John",
  token = "ABC123",
  url,
  email = "john@example.com",
  webUrl = "https://billiq-ai.vercel.app",
  supportEmail = "support@billiq.ai",
}: Props) {
  const previewText = "Reset your BilliqAI password";

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Tailwind>
        <Body className="bg-[#f8fafc] py-10 font-sans">
          <Container className="mx-auto max-w-[600px]">
            {/* Logo Header */}
            <Section className="text-center mb-8">
              <Img
                src={`${webUrl}/billiq-logo.png`}
                width="100"
                height="100"
                alt="BilliqAI Logo"
                className="mx-auto"
              />
            </Section>

            {/* Main Card */}
            <Section className="bg-white rounded-xl shadow-sm border border-[#e2e8f0] overflow-hidden">
              {/* Gradient Header */}
              <Section className="bg-gradient-to-r from-[#7c3aed]/90 to-[#6d28d9]/90 px-8 py-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                  <Text className="text-white text-3xl m-0">🔑</Text>
                </div>
                <Heading className="text-white text-2xl font-bold tracking-tight m-0">
                  Password Reset Request
                </Heading>
              </Section>

              {/* Content */}
              <Section className="px-8 py-6">
                <Text className="text-[#1e293b] text-base mb-4">Hi {firstName},</Text>

                <Text className="text-[#475569] text-base mb-6 leading-6">
                  We received a request to reset the password for your <strong>BilliqAI</strong>{" "}
                  account (<strong>{email}</strong>). For your security, please click the button
                  below to set a new password. This link will expire soon for your protection.
                </Text>

                {/* CTA Button */}
                <Section className="text-center my-8">
                  <Button
                    className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold py-3 px-8 rounded-lg text-base no-underline"
                    href={url ?? `${webUrl}/reset-password?token=${token}`}
                  >
                    Reset Password
                  </Button>
                </Section>

                <Text className="text-[#64748b] text-sm text-center mt-6 mb-2">
                  If the button above doesn't work, copy and paste this link into your browser:
                </Text>
                <Section className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 mb-4">
                  <Text className="text-[#7c3aed] text-sm break-all m-0">
                    🔗 {url ?? `${webUrl}/reset-password?token=${token}`}
                  </Text>
                </Section>

                <Text className="text-[#64748b] text-sm text-center mt-4">
                  Or use this one-time token:{" "}
                  <span className="text-[#7c3aed] font-semibold">{token}</span>
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="text-center mt-8">
              <Text className="text-[#94a3b8] text-xs mb-4">
                If you didn't request this password reset, please ignore this email or contact our
                support team.
              </Text>
              <Text className="text-[#94a3b8] text-xs mb-4">
                Have questions? Our support team is ready to help at{" "}
                <Link href={`mailto:${supportEmail}`} className="text-[#7c3aed] no-underline">
                  {supportEmail}
                </Link>
              </Text>
              <Text className="text-[#94a3b8] text-xs mb-2">
                &copy; {new Date().getFullYear()} BilliqAI. All rights reserved.
              </Text>
              <Text className="text-[#7c3aed] text-xs">
                Transforming documents into intelligent conversations
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
