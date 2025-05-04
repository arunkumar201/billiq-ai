import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import type { Metadata } from "next";
import { ContactForm } from "./components/contact-form";
import { ContactInfo } from "./components/contact-info";
import { MapSection } from "./components/map-section";
import { PageHeader } from "./components/page-header";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Billiq team for questions, support, or partnership inquiries",
};

export default async function ContactPage() {
  return (
    <div className="relative">
      {/* Dot pattern background */}
      <div className="absolute inset-0 overflow-hidden">
        <DotPattern
          dotColor="var(--muted-foreground)"
          dotSize={1}
          spacing={36}
          dotOpacity={0.08}
          className="w-full h-full"
        />
      </div>

      <div className="container mx-auto py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeader />

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Contact Information */}
          <ContactInfo />

          {/* Contact Form */}
          <ContactForm />
        </div>

        {/* Map section */}
        <MapSection />
      </div>
    </div>
  );
}
