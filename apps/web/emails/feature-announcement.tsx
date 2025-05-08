import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

interface Props {
  firstName: string;
  featureUrl: string;
  featureTitle: string;
  featureDescription: string;
  featureHighlights: string[];
  webUrl: string;
  supportEmail: string;
}

export default function FeatureAnnouncement({
  firstName = "John",
  featureUrl,
  featureTitle = "Multi-Model LLM Support",
  featureDescription = "Choose from multiple AI models to power your chatbots",
  webUrl = "https://billiq-ai.vercel.app",
  supportEmail = "support@billiq.ai",
  featureHighlights = [
    "Support for GPT-4, Claude, and more",
    "Automatic model selection based on content",
    "Cost optimization features",
  ],
}: Props) {
  const previewText = `New Feature Alert: ${featureTitle} is now available!`;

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
                <div className="inline-block bg-white/20 rounded-lg py-1 px-3 mb-3">
                  <Text className="text-white text-sm font-medium m-0">New Feature</Text>
                </div>
                <Heading className="text-white text-2xl font-bold tracking-tight m-0">
                  {featureTitle}
                </Heading>
              </Section>

              {/* Content */}
              <Section className="px-8 py-6">
                <Text className="text-[#1e293b] text-base mb-4">Hi {firstName},</Text>

                <Text className="text-[#475569] text-base mb-6 leading-6">
                  We're excited to announce that {featureDescription}. This new capability will help
                  you create even more powerful and efficient chatbots.
                </Text>

                {/* Feature Banner */}
                <Section className="bg-[#f5f3ff] border border-[#e2e8f0] rounded-lg p-5 mb-6">
                  <Text className="text-[#7c3aed] font-semibold text-base m-0 mb-4">
                    What's New:
                  </Text>

                  {featureHighlights.map((highlight, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    <Row key={index} className="mb-3">
                      <Column width="24px" className="pr-0">
                        <Text className="text-[#7c3aed] text-lg m-0">✦</Text>
                      </Column>
                      <Column className="pl-1">
                        <Text className="text-[#475569] text-sm m-0 leading-5">{highlight}</Text>
                      </Column>
                    </Row>
                  ))}
                </Section>

                {/* CTA Button */}
                <Section className="text-center my-8">
                  <Button
                    className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold py-3 px-8 rounded-lg text-base no-underline"
                    href={featureUrl}
                  >
                    Try It Now
                  </Button>
                </Section>

                <Text className="text-[#64748b] text-sm text-center">
                  Want to learn more? Check out our{" "}
                  <Link
                    href={`${webUrl}/docs`}
                    className="text-[#7c3aed] font-semibold no-underline"
                  >
                    documentation
                  </Link>{" "}
                  for detailed guides and examples.
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="text-center mt-8">
              <Text className="text-[#94a3b8] text-xs mb-4">
                Questions about the new feature? Contact our support team at{" "}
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
