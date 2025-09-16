import { Card, CardContent } from "@billiq/ui/card";
import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { Award, Database, FileCheck, Lock, Server, Shield, Users, Workflow } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Security | Billiq",
  description:
    "Learn about Billiq's comprehensive security measures to protect your data and ensure compliance with global privacy standards.",
  openGraph: {
    title: "Billiq Security | Enterprise-Grade Data Protection",
    description:
      "We take security seriously. Discover our robust security measures, data encryption protocols, and compliance certifications.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq Security",
      },
    ],
  },
};

export default function SecurityPage() {
  const securityFeatures = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "End-to-End Encryption",
      description:
        "All data in transit and at rest is encrypted using industry-standard AES-256 encryption protocols.",
    },
    {
      icon: <Server className="h-6 w-6" />,
      title: "Secure Cloud Infrastructure",
      description:
        "Hosted on AWS with multiple redundancy and high-availability zones for 99.99% guaranteed uptime.",
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: "Multi-Factor Authentication",
      description:
        "Prevent unauthorized access with two-factor authentication options including SMS, email, and authenticator apps.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Role-Based Access Control",
      description: "Fine-grained user permissions ensure team members only access what they need.",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Automated Backups",
      description:
        "Daily encrypted backups with point-in-time recovery options to prevent data loss.",
    },
    {
      icon: <FileCheck className="h-6 w-6" />,
      title: "Regular Security Audits",
      description:
        "Third-party penetration testing and vulnerability assessments conducted quarterly.",
    },
  ];

  const certifications = [
    {
      name: "SOC 2 Type II",
      description:
        "Audited and certified for security, availability, processing integrity, confidentiality, and privacy.",
      logo: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      name: "GDPR Compliant",
      description:
        "Fully compliant with the European Union's General Data Protection Regulation for data privacy.",
      logo: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      name: "HIPAA Compliant",
      description:
        "Meeting all requirements for the Health Insurance Portability and Accountability Act for healthcare data.",
      logo: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      name: "ISO 27001",
      description: "Certified for international information security management standards.",
      logo: "https://images.unsplash.com/photo-1605664041952-4a803269602c?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      name: "PCI DSS",
      description:
        "Compliant with Payment Card Industry Data Security Standards for handling credit card data.",
      logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=100&h=100",
    },
  ];

  return (
    <div className="relative">
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DotPattern
          dotColor="var(--muted-foreground)"
          dotSize={1}
          spacing={36}
          dotOpacity={0.08}
          className="w-full h-full"
        />
      </div>

      <div className="container mx-auto py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative px-6 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary">
              <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse" />
              <span className="relative">Enterprise-Grade Security</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Your Data's Security is Our Top Priority
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
            Billiq implements the highest security standards to protect your sensitive billing data
            and ensure compliance with global privacy regulations.
          </p>
        </div>

        {/* Main security image */}
        <div className="relative rounded-xl overflow-hidden mb-24 max-w-5xl mx-auto">
          <Image
            src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80"
            alt="Billiq Security Infrastructure"
            width={1200}
            height={600}
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background opacity-10" />
        </div>

        {/* Security Features */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-16">Comprehensive Security Measures</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, _index) => (
              <Card
                key={feature.title}
                className="overflow-hidden backdrop-blur-sm border border-border/10 hover:shadow-md hover:border-border/20 transition-all"
              >
                <CardContent className="p-6">
                  <div className="mb-4 p-2.5 rounded-xl inline-flex bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-muted/30 rounded-3xl p-8 lg:p-12 mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Certifications & Compliance</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex flex-col items-center p-6 rounded-xl bg-background/50 hover:bg-background transition-colors"
              >
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <Image src={cert.logo} alt={cert.name} width={64} height={64} />
                </div>
                <h3 className="font-medium mb-2">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Security Practices */}
        <div className="max-w-4xl mx-auto mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Our Security Practices</h2>

          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Workflow className="h-5 w-5 text-primary" />
                Secure Development Lifecycle
              </h3>
              <p className="text-muted-foreground mb-4">
                Our development team follows a rigorous secure development lifecycle with multiple
                security checks:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Security requirements defined at the planning stage</li>
                <li>Regular code security reviews and static analysis</li>
                <li>Pre-release security testing and vulnerability scanning</li>
                <li>Continuous security monitoring in production</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Data Protection & Privacy
              </h3>
              <p className="text-muted-foreground mb-4">
                We implement strict data protection protocols to safeguard your billing information:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Strict data access controls with detailed audit logs</li>
                <li>Customer data isolation and segregation</li>
                <li>Encrypted data export and secure file handling</li>
                <li>Automated data retention and deletion policies</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Incident Response Plan
              </h3>
              <p className="text-muted-foreground mb-4">
                Our dedicated security team is prepared to respond quickly to any security events:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>24/7/365 security monitoring and alerting</li>
                <li>Documented incident response procedures</li>
                <li>Regular incident response drills and simulations</li>
                <li>Transparent communication with affected customers</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Security Whitepaper CTA */}
        <div className="max-w-4xl mx-auto px-8 py-12 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 text-center md:text-left">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-4">Download our Security Whitepaper</h2>
              <p className="text-muted-foreground mb-0">
                Get detailed information about our security measures, compliance standards, and data
                protection policies.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="#"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Download Whitepaper
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
