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
  actionType: "upload_document" | "upgrade_plan" | "complete_profile";
  actionUrl: string;
  currentUsage?: {
    documentsProcessed: number;
    totalQueries: number;
  };
  planDetails?: {
    currentPlan: string;
    nextPlan: string;
    additionalFeatures: string[];
  };
  webUrl: string;
  supportEmail: string;
}

export default function ActionPrompt({
  firstName = "John",
  actionType = "upload_document",
  actionUrl = "https://billiq.ai/upload",
  currentUsage,
  planDetails,
  supportEmail = "support@billiq.ai",
  webUrl = "https://billiq-ai.vercel.app",
}: Props) {
  const getActionContent = () => {
    switch (actionType) {
      case "upload_document":
        return {
          title: "Upload Your First Document",
          description: "Start creating intelligent chatbots by uploading your documents",
          buttonText: "Upload Now",
          icon: "📄",
          benefits: [
            "Process any document format (PDF, DOC, TXT)",
            "AI-powered document analysis",
            "Instant chatbot creation",
          ],
        };
      case "upgrade_plan":
        return {
          title: "Upgrade to Unlock More Features",
          description: `You've processed ${currentUsage?.documentsProcessed} documents and handled ${currentUsage?.totalQueries} queries. Time to scale up!`,
          buttonText: "Upgrade Now",
          icon: "⚡",
          benefits: planDetails?.additionalFeatures || [],
        };
      case "complete_profile":
        return {
          title: "Complete Your Profile",
          description: "Enhance your BilliqAI experience by completing your profile",
          buttonText: "Complete Profile",
          icon: "👤",
          benefits: [
            "Personalized document recommendations",
            "Team collaboration features",
            "Custom chatbot branding",
          ],
        };
      default:
        return {
          title: "Take the Next Step",
          description: "Explore more of BilliqAI features",
          buttonText: "Get Started",
          icon: "🚀",
          benefits: [],
        };
    }
  };

  const content = getActionContent();
  const previewText = `${content.title} - Enhance your BilliqAI experience`;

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
                  <Text className="text-white text-3xl m-0">{content.icon}</Text>
                </div>
                <Heading className="text-white text-2xl font-bold tracking-tight m-0">
                  {content.title}
                </Heading>
              </Section>

              {/* Content */}
              <Section className="px-8 py-6">
                <Text className="text-[#1e293b] text-base mb-4">Hi {firstName},</Text>

                <Text className="text-[#475569] text-base mb-6 leading-6">
                  {content.description}
                </Text>

                {actionType === "upgrade_plan" && planDetails && (
                  <Section className="bg-[#f5f3ff] border border-[#e2e8f0] rounded-lg p-4 mb-6">
                    <Row>
                      <Column>
                        <Text className="text-[#1e293b] text-sm m-0 mb-1">
                          Current Plan:{" "}
                          <span className="font-semibold">{planDetails.currentPlan}</span>
                        </Text>
                        <Text className="text-[#7c3aed] font-semibold text-sm m-0">
                          Recommended: {planDetails.nextPlan}
                        </Text>
                      </Column>
                    </Row>
                  </Section>
                )}

                {/* Benefits Section */}
                {content.benefits.length > 0 && (
                  <Section className="bg-[#fafafa] border border-[#e2e8f0] rounded-lg p-5 mb-6">
                    <Text className="text-[#1e293b] font-semibold text-base m-0 mb-4">
                      You'll get access to:
                    </Text>

                    {content.benefits.map((benefit, _index) => (
                      <Row key={benefit} className="mb-3">
                        <Column width="24px" className="pr-0">
                          <Text className="text-[#7c3aed] text-base m-0">✓</Text>
                        </Column>
                        <Column className="pl-1">
                          <Text className="text-[#475569] text-sm m-0 leading-5">{benefit}</Text>
                        </Column>
                      </Row>
                    ))}
                  </Section>
                )}

                {/* CTA Button */}
                <Section className="text-center my-8">
                  <Button
                    className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold py-3 px-8 rounded-lg text-base no-underline"
                    href={actionUrl}
                  >
                    {content.buttonText}
                  </Button>
                </Section>

                <Text className="text-[#64748b] text-sm text-center">
                  Need help? Check our{" "}
                  <Link
                    href={`${webUrl}/docs`}
                    className="text-[#7c3aed] font-semibold no-underline"
                  >
                    documentation
                  </Link>{" "}
                  or contact support.
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="text-center mt-8">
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
