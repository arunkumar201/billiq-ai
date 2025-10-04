"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { CreditCard, Key, Settings2, Users } from "lucide-react";
import Link from "next/link";

const settingsCategories = [
  {
    title: "API Keys",
    description: "Manage your API keys and access tokens",
    icon: Key,
    href: "/dashboard/settings/api-keys",
  },
  {
    title: "Billing",
    description: "View and manage your subscription and billing",
    icon: CreditCard,
    href: "/dashboard/settings/billing",
  },
  {
    title: "Team",
    description: "Manage team members and permissions",
    icon: Users,
    href: "/dashboard/settings/team",
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your account, billing, and platform settings"
        icon={Settings2}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {settingsCategories.map((category) => (
          <Link key={category.href} href={category.href}>
            <Card className="transition-all hover:shadow-md cursor-pointer h-full">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <category.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="mt-4">{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm text-primary hover:underline">Configure →</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
