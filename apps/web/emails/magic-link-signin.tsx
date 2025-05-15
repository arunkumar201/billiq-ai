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

export default function MagicLinkSignin({
  firstName = "John",
  token = "ABC123",
  url,
  email = "john@example.com",
  webUrl = "https://billiq-ai.vercel.app",
  supportEmail = "support@billiq.ai",
}: Props) {
  const previewText = "Sign in to BilliqAI";

  console.log("email", email);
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
              <Section className="bg-gradient-to-r from-[#3b82f6]/90 to-[#4f46e5]/90 px-8 py-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                  <Text className="text-white text-3xl m-0">🔑</Text>
                </div>
                <Heading className="text-white text-2xl font-bold tracking-tight m-0">
                  Sign in to BilliqAI
                </Heading>
              </Section>

              {/* Content */}
              <Section className="px-8 py-6">
                <Text className="text-[#1e293b] text-base mb-4">Hi {firstName},</Text>

                <Text className="text-[#475569] text-base mb-6 leading-6">
                  You've requested a magic link to sign in to your <strong>BilliqAI</strong>{" "}
                  account. Click the button below to securely sign in to your account without
                  needing a password.
                </Text>

                {/* CTA Button */}
                <Section className="text-center my-8">
                  <Button
                    className="bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold py-3 px-8 rounded-lg text-base no-underline"
                    href={url ?? `${webUrl}/auth/sign-in/magic-link?token=${token}`}
                  >
                    Sign In
                  </Button>
                </Section>

                <Text className="text-[#64748b] text-sm text-center mt-6 mb-2">
                  If the button above doesn't work, copy and paste this link into your browser:
                </Text>
                <Section className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 mb-4">
                  <Text className="text-[#3b82f6] text-sm break-all m-0">
                    🔗 {url ?? `${webUrl}/auth/sign-in/magic-link?token=${token}`}
                  </Text>
                </Section>

                <Text className="text-[#64748b] text-sm mt-6">
                  This magic link will expire in 5 minutes for security reasons. If you need a new
                  link, you can request one on the sign-in page.
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="text-center mt-8">
              <Text className="text-[#94a3b8] text-xs mb-4">
                If you didn't request this magic link, you can safely ignore this email.
              </Text>
              <Text className="text-[#94a3b8] text-xs mb-4">
                Have questions? Our support team is ready to help at{" "}
                <Link href={`mailto:${supportEmail}`} className="text-[#3b82f6] no-underline">
                  {supportEmail}
                </Link>
              </Text>
              <Text className="text-[#94a3b8] text-xs mb-2">
                &copy; {new Date().getFullYear()} BilliqAI. All rights reserved.
              </Text>
              <Text className="text-[#3b82f6] text-xs">
                Transforming documents into intelligent conversations
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
