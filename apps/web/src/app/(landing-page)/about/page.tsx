import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the Billiq team, our mission, and our vision for the future of billing and invoicing",
};

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
}

export default function AboutPage() {
  // Sample team members - would be replaced with actual data
  const teamMembers: TeamMember[] = [
    {
      name: "Jane Smith",
      role: "CEO & Co-Founder",
      bio: "Prior to founding Billiq, Jane was a fintech executive with over 15 years of experience in payment processing systems.",
      imageSrc:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "David Chen",
      role: "CTO & Co-Founder",
      bio: "David brings over a decade of engineering leadership from top tech companies, with expertise in AI and machine learning.",
      imageSrc:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Sarah Johnson",
      role: "Head of Product",
      bio: "Sarah is passionate about creating intuitive user experiences. She previously led product teams at several successful SaaS startups.",
      imageSrc:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Michael Rodriguez",
      role: "VP of Engineering",
      bio: "Michael oversees our engineering teams with a focus on building scalable, reliable systems that can handle the complexities of modern billing.",
      imageSrc:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
    },
  ];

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

      {/* Header section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
              Our Mission
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl">
              To transform billing and invoicing from a business burden into a strategic advantage
              through AI-powered automation and intelligence.
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/3 right-0 translate-x-1/2 -translate-y-1/3 w-[250px] h-[250px] rounded-full bg-secondary/5 blur-3xl" />
      </section>

      {/* Our story section */}
      <section className="relative py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-50 blur-xl" />
              <div className="relative bg-card rounded-lg overflow-hidden border border-border/50 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                  alt="Billiq team working together"
                  width={800}
                  height={500}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
              <div className="mt-6 space-y-6 text-muted-foreground">
                <p>
                  Billiq was founded in 2021 by a team of finance and technology experts who had
                  firsthand experience with the frustrations of billing and invoicing systems.
                </p>
                <p>
                  We saw businesses spending countless hours on manual billing processes, dealing
                  with errors, and struggling to maintain cash flow due to inefficient systems. We
                  knew there had to be a better way.
                </p>
                <p>
                  By combining AI technology with deep domain expertise in finance and accounting,
                  we built a platform that not only automates billing workflows but makes them
                  smarter, more accurate, and more efficient.
                </p>
                <p>
                  Today, Billiq serves thousands of businesses worldwide, from solo entrepreneurs to
                  large enterprises, all with the same goal: to spend less time on billing and more
                  time growing their business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">Our Values</h2>
            <p className="mt-4 text-xl text-muted-foreground">
              The principles that guide everything we do at Billiq
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Customer Obsession",
                description:
                  "We start with the customer and work backwards, striving to earn and maintain their trust in everything we do.",
                icon: "🧭",
              },
              {
                title: "Innovation",
                description:
                  "We constantly challenge ourselves to push boundaries and find better ways to solve problems through technology.",
                icon: "💡",
              },
              {
                title: "Simplicity",
                description:
                  "We believe in making complex processes simple and intuitive, so our users can focus on what matters most.",
                icon: "✨",
              },
              {
                title: "Integrity",
                description:
                  "We are honest, transparent, and committed to doing what's best for our customers and our company.",
                icon: "🤝",
              },
              {
                title: "Excellence",
                description:
                  "We hold ourselves to high standards and take pride in our work, continuously improving our product and ourselves.",
                icon: "🏆",
              },
              {
                title: "Inclusivity",
                description:
                  "We value diverse perspectives and create products that are accessible and useful for businesses of all sizes and backgrounds.",
                icon: "🌍",
              },
            ].map((value, _i) => (
              <div
                key={value.title}
                className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="relative py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">Our Team</h2>
            <p className="mt-4 text-xl text-muted-foreground">
              Meet the people building the future of billing and invoicing
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, _i) => (
              <div key={member.name} className="group">
                <div className="relative mb-5 overflow-hidden rounded-xl bg-muted">
                  <div className="aspect-w-1 aspect-h-1 group-hover:scale-105 transition duration-500">
                    <Image src={member.imageSrc} alt={member.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition duration-300" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Join Our Journey</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're on a mission to transform how businesses handle billing and invoicing. Whether
              you're a customer, partner, or want to join our team, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-lg bg-primary text-white hover:bg-primary/90 font-medium shadow-sm transition"
              >
                Contact Us
              </Link>
              <Link
                href="/careers"
                className="px-5 py-2.5 rounded-lg bg-card border border-border hover:bg-muted font-medium shadow-sm transition"
              >
                View Open Positions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
