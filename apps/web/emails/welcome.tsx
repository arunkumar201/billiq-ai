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
  email: string;
  dashboardUrl: string;
}

export default function Welcome({
  firstName = "John",
  dashboardUrl = "https://billiq.ai/dashboard",
}: Props) {
  const previewText = "Welcome to BilliqAI - Your AI-Powered Document Chat Platform";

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
                src="https://billiq.ai/billiq-logo.png"
                width="64"
                height="64"
                alt="BilliqAI Logo"
                className="mx-auto"
              />
            </Section>

            {/* Main Card */}
            <Section className="bg-white rounded-xl shadow-sm border border-[#e2e8f0] overflow-hidden">
              {/* Gradient Header */}
              <Section className="bg-gradient-to-r from-[#7c3aed]/90 to-[#6d28d9]/90 px-8 py-6 text-center">
                <Heading className="text-white text-2xl font-bold tracking-tight m-0">
                  Welcome to BilliqAI!
                </Heading>
                <Text className="text-white/80 text-sm mt-1 mb-0">
                  Document-based AI Chatbots Platform
                </Text>
              </Section>

              {/* Content */}
              <Section className="px-8 py-6">
                <Text className="text-[#1e293b] text-base mb-4">Hi {firstName},</Text>

                <Text className="text-[#475569] text-base mb-6 leading-6">
                  Thank you for joining BilliqAI! We're excited to help you transform your documents
                  into intelligent, interactive AI chatbots. Here's what you can do right away:
                </Text>

                {/* Feature Cards */}
                <Row>
                  <Column className="px-2">
                    <Section className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 mb-4">
                      <Text className="text-[#7c3aed] font-semibold text-base m-0 mb-2">
                        ✨ Upload Documents
                      </Text>
                      <Text className="text-[#475569] text-sm m-0">
                        Start by uploading your PDFs, docs, or text files
                      </Text>
                    </Section>
                  </Column>
                </Row>

                <Row>
                  <Column className="px-2">
                    <Section className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 mb-4">
                      <Text className="text-[#7c3aed] font-semibold text-base m-0 mb-2">
                        🤖 Create Chatbots
                      </Text>
                      <Text className="text-[#475569] text-sm m-0">
                        Build custom chatbots tailored to your specific needs
                      </Text>
                    </Section>
                  </Column>
                </Row>

                <Row>
                  <Column className="px-2">
                    <Section className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-4 mb-6">
                      <Text className="text-[#7c3aed] font-semibold text-base m-0 mb-2">
                        📊 Track Analytics
                      </Text>
                      <Text className="text-[#475569] text-sm m-0">
                        Monitor usage and gain valuable insights
                      </Text>
                    </Section>
                  </Column>
                </Row>

                {/* CTA Button */}
                <Section className="text-center my-8">
                  <Button
                    className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold py-3 px-8 rounded-lg text-base no-underline"
                    href={dashboardUrl}
                  >
                    Get Started Now
                  </Button>
                </Section>

                <Text className="text-[#64748b] text-sm text-center mt-6">
                  Need inspiration? Check out our{" "}
                  <Link
                    href="https://billiq.ai/templates"
                    className="text-[#7c3aed] font-semibold no-underline"
                  >
                    template gallery
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="https://billiq.ai/docs"
                    className="text-[#7c3aed] font-semibold no-underline"
                  >
                    documentation
                  </Link>
                  .
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="text-center mt-8">
              <Text className="text-[#94a3b8] text-xs mb-4">
                Need help getting started? Our support team is here for you at{" "}
                <Link href="mailto:support@billiq.ai" className="text-[#7c3aed] no-underline">
                  support@billiq.ai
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
