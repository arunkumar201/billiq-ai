import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@billiq/ui/tabs";
import {
  ArrowRight,
  Briefcase,
  Building,
  CheckCircle2,
  Clock,
  Coffee,
  Gem,
  Globe,
  Heart,
  Laptop,
  LightbulbIcon,
  MapPin,
  School,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers | Billiq",
  description:
    "Join the Billiq team and help transform how businesses manage their invoicing and payments. Explore our open positions and company culture.",
  openGraph: {
    title: "Careers at Billiq | Join Our Team",
    description:
      "Build your career at Billiq and help transform the future of business finance. Discover our open positions, benefits, and company culture.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Careers at Billiq",
      },
    ],
  },
};

export default function CareersPage() {
  // Job departments
  const departments = [
    { name: "All", slug: "all" },
    { name: "Engineering", slug: "engineering" },
    { name: "Product", slug: "product" },
    { name: "Design", slug: "design" },
    { name: "Marketing", slug: "marketing" },
    { name: "Sales", slug: "sales" },
    { name: "Customer Success", slug: "customer-success" },
    { name: "Operations", slug: "operations" },
  ];

  // Company values
  const values = [
    {
      icon: <Gem className="h-6 w-6" />,
      title: "Customer First",
      description:
        "We put our customers at the center of everything we do, solving their problems with empathy and care.",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Innovation",
      description:
        "We embrace new ideas and technologies to continuously improve our products and solve complex problems.",
    },
    {
      icon: <LightbulbIcon className="h-6 w-6" />,
      title: "Transparency",
      description:
        "We communicate openly and honestly, sharing both successes and challenges with each other and our customers.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Diversity & Inclusion",
      description:
        "We celebrate diverse perspectives and create an environment where everyone feels welcome and valued.",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6" />,
      title: "Excellence",
      description:
        "We set high standards and take pride in delivering quality work that exceeds expectations.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Collaboration",
      description:
        "We work together across teams and functions, leveraging our collective strengths to achieve common goals.",
    },
  ];

  // Benefits
  const benefits = [
    {
      icon: <Laptop className="h-5 w-5" />,
      title: "Flexible Work",
      description:
        "Enjoy flexible working hours and remote options that suit your lifestyle and productivity.",
    },
    {
      icon: <Building className="h-5 w-5" />,
      title: "Top-tier Benefits",
      description:
        "Comprehensive health, dental, and vision insurance for you and your dependents.",
    },
    {
      icon: <Coffee className="h-5 w-5" />,
      title: "Work-Life Balance",
      description: "Unlimited PTO, parental leave, and wellness programs to keep you at your best.",
    },
    {
      icon: <School className="h-5 w-5" />,
      title: "Learning & Development",
      description:
        "Professional growth budget, mentorship programs, and ongoing learning opportunities.",
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Inclusive Culture",
      description: "A diverse and supportive environment where every voice is heard and valued.",
    },
    {
      icon: <Globe className="h-5 w-5" />,
      title: "Global Impact",
      description:
        "Make a meaningful difference in how businesses around the world manage their finances.",
    },
  ];

  // Job openings
  const jobOpenings = [
    {
      id: "senior-frontend-engineer",
      title: "Senior Frontend Engineer",
      department: "Engineering",
      location: "Ahmedabad, India (Remote Option)",
      type: "Full-time",
      posted: "May 1, 2025",
      description:
        "We're looking for a Senior Frontend Engineer to help build and improve our user interfaces and experiences. You'll work closely with our design and product teams to create beautiful, responsive, and accessible interfaces.",
      slug: "/careers/senior-frontend-engineer",
    },
    {
      id: "product-manager",
      title: "Product Manager",
      department: "Product",
      location: "Remote (India)",
      type: "Full-time",
      posted: "April 28, 2025",
      description:
        "Join our product team to drive the vision, strategy, and execution of new features and improvements. You'll collaborate with engineering, design, and customer-facing teams to deliver exceptional user experiences.",
      slug: "/careers/product-manager",
    },
    {
      id: "ux-designer",
      title: "UX Designer",
      department: "Design",
      location: "Ahmedabad, India (Remote Option)",
      type: "Full-time",
      posted: "April 25, 2025",
      description:
        "We're seeking a talented UX Designer to create intuitive and delightful user experiences for our product. You'll conduct user research, create wireframes, prototypes, and work closely with the engineering team.",
      slug: "/careers/ux-designer",
    },
    {
      id: "backend-engineer",
      title: "Backend Engineer",
      department: "Engineering",
      location: "Remote (India)",
      type: "Full-time",
      posted: "April 22, 2025",
      description:
        "Help us build robust, scalable, and efficient backend systems. You'll work with modern technologies to solve complex problems and ensure our platform is reliable, secure, and performant.",
      slug: "/careers/backend-engineer",
    },
    {
      id: "customer-success-manager",
      title: "Customer Success Manager",
      department: "Customer Success",
      location: "Ahmedabad, India",
      type: "Full-time",
      posted: "April 20, 2025",
      description:
        "Join our customer success team to help our clients maximize value from our platform. You'll onboard new customers, provide training, and build strong relationships to ensure customer satisfaction and retention.",
      slug: "/careers/customer-success-manager",
    },
    {
      id: "sales-representative",
      title: "Sales Representative",
      department: "Sales",
      location: "Remote (India)",
      type: "Full-time",
      posted: "April 18, 2025",
      description:
        "We're looking for sales professionals to help grow our customer base. You'll identify and engage with potential clients, understand their needs, and demonstrate how our platform can solve their invoicing and payment challenges.",
      slug: "/careers/sales-representative",
    },
    {
      id: "content-marketing-specialist",
      title: "Content Marketing Specialist",
      department: "Marketing",
      location: "Remote (India)",
      type: "Full-time",
      posted: "April 15, 2025",
      description:
        "Create compelling content that educates and engages our audience. You'll develop blog posts, case studies, social media content, and other materials to support our marketing efforts and drive growth.",
      slug: "/careers/content-marketing-specialist",
    },
    {
      id: "data-analyst",
      title: "Data Analyst",
      department: "Operations",
      location: "Ahmedabad, India (Remote Option)",
      type: "Full-time",
      posted: "April 10, 2025",
      description:
        "Join our team to analyze and interpret complex data sets. You'll create reports, dashboards, and insights that help drive business decisions and improve our product and operations.",
      slug: "/careers/data-analyst",
    },
  ];

  return (
    <div className="relative min-h-screen">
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
              <span className="relative">Join Our Team</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Build Your Career at Billiq
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10">
            Join us in transforming how businesses manage their finances. We're looking for
            passionate people to help us build the future of billing.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link
              href="#open-positions"
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              View Open Positions
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border px-8 text-sm font-medium shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Learn About Us
            </Link>
          </div>
        </div>

        {/* Company Mission */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3">
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-4">
                At Billiq, we're on a mission to simplify financial operations for businesses of all
                sizes. We believe that managing invoices and payments should be effortless, allowing
                businesses to focus on what they do best.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our team is building innovative solutions that automate billing workflows, improve
                cash flow, and provide valuable insights through data. We're passionate about
                creating tools that make a real difference for our customers.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=60&h=60",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=60&h=60",
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=60&h=60",
                    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=60&h=60",
                  ].map((img, _i) => (
                    <div
                      key={img}
                      className="relative w-10 h-10 rounded-full border-2 border-background overflow-hidden"
                    >
                      <Image
                        src={img}
                        alt="Team member"
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Join our team of{" "}
                  <span className="font-medium text-foreground">45+ professionals</span> from around
                  the world
                </p>
              </div>
            </div>
            <div className="md:col-span-2 relative">
              <div className="rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80"
                  alt="Billiq team collaborating"
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Company Values */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
              These core principles guide everything we do, from product development to how we
              interact with customers and each other.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, _index) => (
              <div
                key={value.title}
                className="p-6 rounded-xl border border-border/50 hover:border-border hover:shadow-md transition-all bg-card"
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary inline-block mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80"
                  alt="Billiq office culture"
                  width={600}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Benefits & Perks</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe in taking care of our team. Here are some of the benefits and perks
                you'll enjoy when you join Billiq.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {benefits.map((benefit, _index) => (
                  <div key={benefit.title} className="flex gap-3">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Open Positions */}
        <div id="open-positions" className="max-w-5xl mx-auto mb-20 scroll-mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
              Join our team and help us build the future of billing and invoicing. We're looking for
              talented individuals to help us grow and innovate.
            </p>
          </div>

          <div className="mb-8">
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground mb-8 overflow-x-auto w-full gap-3">
                {departments.map((department) => (
                  <TabsTrigger
                    key={department.slug}
                    value={department.slug}
                    className="rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm  min-w-fit"
                  >
                    {department.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all" className="mt-0">
                <div className="space-y-4">
                  {jobOpenings.map((job) => (
                    <Link key={job.id} href={job.slug}>
                      <div className="p-6 rounded-xl border border-border/50 hover:border-border hover:shadow-md transition-all bg-card">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                            <p className="text-muted-foreground mb-4">{job.description}</p>
                            <div className="flex flex-wrap gap-3">
                              <div className="flex items-center gap-1 text-sm">
                                <Briefcase className="h-4 w-4 text-muted-foreground" />
                                <span>{job.department}</span>
                              </div>
                              <div className="flex items-center gap-1 text-sm">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{job.location}</span>
                              </div>
                              <div className="flex items-center gap-1 text-sm">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{job.type}</span>
                              </div>
                            </div>
                          </div>
                          <div className="shrink-0">
                            <div className="inline-flex items-center text-primary font-medium">
                              View details <ArrowRight className="ml-2 h-4 w-4" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </TabsContent>

              {/* Filter by department - these would be implemented with filtered jobs */}
              {departments.slice(1).map((department) => (
                <TabsContent key={department.slug} value={department.slug} className="mt-0">
                  <div className="space-y-4">
                    {jobOpenings
                      .filter((job) => job.department === department.name)
                      .map((job) => (
                        <Link key={job.id} href={job.slug}>
                          <div className="p-6 rounded-xl border border-border/50 hover:border-border hover:shadow-md transition-all bg-card">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div>
                                <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                                <p className="text-muted-foreground mb-4">{job.description}</p>
                                <div className="flex flex-wrap gap-3">
                                  <div className="flex items-center gap-1 text-sm">
                                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                                    <span>{job.department}</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-sm">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <span>{job.location}</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-sm">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <span>{job.type}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="shrink-0">
                                <div className="inline-flex items-center text-primary font-medium">
                                  View details <ArrowRight className="ml-2 h-4 w-4" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>

        {/* Don't See a Fit CTA */}
        <div className="max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
            <div className="relative z-10 text-center">
              <h3 className="text-xl font-bold mb-3">
                Don't see a position that fits your skills?
              </h3>
              <p className="text-muted-foreground mb-6">
                We're always looking for talented individuals to join our team. Send us your resume
                and we'll keep you in mind for future opportunities.
              </p>
              <div className="flex justify-center">
                <Link
                  href="mailto:careers@billiq.ai"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Send Us Your Resume
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
