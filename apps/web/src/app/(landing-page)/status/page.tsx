import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cloud,
  Command,
  Database,
  Globe,
  Lock,
  RefreshCw,
  XCircle,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "System Status | Billiq",
  description:
    "View the current status of Billiq services and systems. Check for any ongoing incidents or maintenance.",
  openGraph: {
    title: "Billiq System Status | Service Availability",
    description:
      "Real-time status information for all Billiq services. Stay informed about system performance and any ongoing incidents.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq System Status",
      },
    ],
  },
};

type SystemStatus = "operational" | "degraded" | "major_outage" | "maintenance";
type IncidentStatus = "resolved" | "investigating" | "identified" | "monitoring";
type MaintenanceStatus = "scheduled" | "in_progress" | "completed";

export default function StatusPage() {
  // Current date in localized format
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });

  // Systems status data - would ideally come from an API
  const systemStatus = {
    overall: "operational" as SystemStatus, // operational, degraded, major_outage, maintenance
    lastUpdated: "2 minutes ago",
    uptime: {
      last24h: "100%",
      last7d: "99.99%",
      last30d: "99.97%",
    },
    systems: [
      {
        name: "API Services",
        status: "operational" as SystemStatus,
        icon: <Command className="h-5 w-5" />,
        components: [
          { name: "REST API", status: "operational" as SystemStatus },
          { name: "GraphQL API", status: "operational" as SystemStatus },
          { name: "Webhooks", status: "operational" as SystemStatus },
        ],
      },
      {
        name: "Web Application",
        status: "operational" as SystemStatus,
        icon: <Globe className="h-5 w-5" />,
        components: [
          { name: "Dashboard", status: "operational" as SystemStatus },
          { name: "User Portal", status: "operational" as SystemStatus },
          { name: "Client Portal", status: "operational" as SystemStatus },
        ],
      },
      {
        name: "Payment Processing",
        status: "degraded" as SystemStatus,
        icon: <Zap className="h-5 w-5" />,
        components: [
          {
            name: "Payment Gateway",
            status: "degraded" as SystemStatus,
            message: "Some payment methods experiencing delays",
          },
          {
            name: "Subscription Billing",
            status: "operational" as SystemStatus,
          },
          {
            name: "Payment Notifications",
            status: "operational" as SystemStatus,
          },
        ],
      },
      {
        name: "Data Infrastructure",
        status: "operational" as SystemStatus,
        icon: <Database className="h-5 w-5" />,
        components: [
          { name: "Primary Database", status: "operational" as SystemStatus },
          {
            name: "Database Replication",
            status: "operational" as SystemStatus,
          },
          { name: "Backup Systems", status: "operational" as SystemStatus },
        ],
      },
      {
        name: "Cloud Services",
        status: "operational" as SystemStatus,
        icon: <Cloud className="h-5 w-5" />,
        components: [
          { name: "File Storage", status: "operational" as SystemStatus },
          { name: "Email Delivery", status: "operational" as SystemStatus },
          { name: "PDF Generation", status: "operational" as SystemStatus },
        ],
      },
      {
        name: "Security Services",
        status: "operational" as SystemStatus,
        icon: <Lock className="h-5 w-5" />,
        components: [
          { name: "Authentication", status: "operational" as SystemStatus },
          { name: "Access Controls", status: "operational" as SystemStatus },
          { name: "Fraud Protection", status: "operational" as SystemStatus },
        ],
      },
    ],
    incidents: [
      {
        id: "INC-2025-05-01-001",
        status: "resolved" as IncidentStatus, // investigating, identified, monitoring, resolved
        title: "Payment processing delays",
        date: "May 1, 2025",
        time: "10:30 AM - 11:45 AM UTC",
        updates: [
          {
            time: "11:45 AM UTC",
            message:
              "The issue has been resolved and all systems are functioning normally. We identified a configuration issue with our payment processor integration that has been fixed.",
            status: "resolved" as IncidentStatus,
          },
          {
            time: "11:15 AM UTC",
            message:
              "We've identified the issue and are implementing a fix. Some payments may still experience delays.",
            status: "identified" as IncidentStatus,
          },
          {
            time: "10:30 AM UTC",
            message:
              "We're investigating reports of delays in payment processing for certain payment methods.",
            status: "investigating" as IncidentStatus,
          },
        ],
      },
      {
        id: "INC-2025-04-28-002",
        status: "resolved" as IncidentStatus,
        title: "API rate limiting issues",
        date: "April 28, 2025",
        time: "3:15 PM - 4:20 PM UTC",
        updates: [
          {
            time: "4:20 PM UTC",
            message:
              "The rate limiting issue has been fixed and API performance has been restored to normal levels.",
            status: "resolved" as IncidentStatus,
          },
          {
            time: "3:45 PM UTC",
            message:
              "We've identified an issue with our rate limiting system. Our engineers are implementing a fix.",
            status: "identified" as IncidentStatus,
          },
          {
            time: "3:15 PM UTC",
            message: "We're investigating reports of API throttling and unexpected rate limits.",
            status: "investigating" as IncidentStatus,
          },
        ],
      },
    ],
    maintenance: [
      {
        id: "MNT-2025-05-10-001",
        status: "scheduled" as MaintenanceStatus, // scheduled, in_progress, completed
        title: "Database performance upgrades",
        date: "May 10, 2025",
        time: "01:00 AM - 03:00 AM UTC",
        description:
          "We'll be upgrading our database infrastructure to improve performance and reliability. The service may experience brief interruptions during this time.",
        impact: "Minimal impact expected. Brief periods of read-only mode possible.",
      },
    ],
  };

  // Helper function to get status icon
  const getStatusIcon = (status: SystemStatus) => {
    switch (status) {
      case "operational":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "degraded":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case "major_outage":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "maintenance":
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  // Helper function to get status text
  const getStatusText = (status: SystemStatus) => {
    switch (status) {
      case "operational":
        return "Operational";
      case "degraded":
        return "Degraded Performance";
      case "major_outage":
        return "Major Outage";
      case "maintenance":
        return "Under Maintenance";
      default:
        return "Unknown Status";
    }
  };

  // Helper function to get status color class
  const getStatusColorClass = (status: SystemStatus) => {
    switch (status) {
      case "operational":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "degraded":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
      case "major_outage":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "maintenance":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  // Helper function to get incident status icon
  const getIncidentStatusIcon = (status: IncidentStatus) => {
    switch (status) {
      case "resolved":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "investigating":
        return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case "identified":
        return <AlertTriangle className="h-4 w-4 text-blue-500" />;
      case "monitoring":
        return <RefreshCw className="h-4 w-4 text-purple-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />;
    }
  };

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
              <span className="relative">Status</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            System Status
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10">
            Current operational status of all Billiq services. Check for any ongoing incidents or
            scheduled maintenance.
          </p>
        </div>

        {/* Current Status Overview */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center p-6 rounded-xl bg-card border border-border shadow-sm mb-8">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              {getStatusIcon(systemStatus.overall)}
              <div>
                <h2 className="text-xl font-semibold">
                  {systemStatus.overall === "operational"
                    ? "All Systems Operational"
                    : systemStatus.overall === "degraded"
                      ? "Some Systems Degraded"
                      : systemStatus.overall === "major_outage"
                        ? "Major System Outage"
                        : "System Maintenance in Progress"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Last updated {systemStatus.lastUpdated}
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">24h Uptime</p>
                <p className="text-lg font-semibold text-green-500">
                  {systemStatus.uptime.last24h}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">7d Uptime</p>
                <p className="text-lg font-semibold text-green-500">{systemStatus.uptime.last7d}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">30d Uptime</p>
                <p className="text-lg font-semibold text-green-500">
                  {systemStatus.uptime.last30d}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 p-4 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">
              Current time:{" "}
              <span className="font-medium">
                {currentDate}, {currentTime}
              </span>
            </p>
          </div>
        </div>

        {/* System Components Status */}
        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-6">System Components</h2>

          <div className="space-y-6">
            {systemStatus.systems.map((system, _idx) => (
              <div key={system.name} className="border border-border rounded-xl overflow-hidden">
                <div className="p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        system.status === "operational"
                          ? "bg-green-100 dark:bg-green-900"
                          : "bg-amber-100 dark:bg-amber-900"
                      }`}
                    >
                      {system.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{system.name}</h3>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColorClass(
                      system.status,
                    )}`}
                  >
                    {getStatusText(system.status)}
                  </div>
                </div>

                <div className="divide-y divide-border">
                  {system.components.map((component, _compIdx) => (
                    <div
                      key={`${system.name}-${component.name}`}
                      className="p-4 flex justify-between items-center bg-card/50"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{component.name}</span>
                        {component.status !== "operational" &&
                          "message" in component &&
                          component.message && (
                            <span className="text-xs text-muted-foreground">
                              — {component.message}
                            </span>
                          )}
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(component.status)}
                        <span className="text-sm font-medium">
                          {getStatusText(component.status)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Incidents */}
        {systemStatus.incidents.some((i) => i.status !== "resolved") && (
          <div className="max-w-5xl mx-auto mb-16">
            <h2 className="text-2xl font-bold mb-6">Active Incidents</h2>

            <div className="space-y-4">
              {systemStatus.incidents
                .filter((incident) => incident.status !== "resolved")
                .map((incident, _idx) => (
                  <div
                    key={incident.id}
                    className="border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 rounded-xl overflow-hidden"
                  >
                    <div className="p-4 md:p-6 border-b border-amber-200 dark:border-amber-800">
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="text-lg font-semibold">{incident.title}</h3>
                        <div className="px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                          {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {incident.date}, {incident.time}
                      </p>
                    </div>

                    <div className="p-4 md:p-6">
                      <h4 className="text-sm font-medium text-muted-foreground mb-4">Updates</h4>
                      <div className="space-y-4">
                        {incident.updates.map((update, _updateIdx) => (
                          <div key={`${incident.id}-${update.time}`} className="flex gap-3">
                            <div className="mt-0.5">{getIncidentStatusIcon(update.status)}</div>
                            <div>
                              <div className="text-sm font-medium">{update.time}</div>
                              <p className="text-sm text-muted-foreground mt-1">{update.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Past Incidents */}
        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-6">Past Incidents</h2>

          <div className="space-y-4">
            {systemStatus.incidents
              .filter((incident) => incident.status === "resolved")
              .map((incident, _idx) => (
                <div
                  key={incident.id}
                  className="border border-border rounded-xl overflow-hidden bg-card"
                >
                  <div className="p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <h3 className="font-medium">{incident.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {incident.date}, {incident.time}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="text-sm text-primary hover:underline flex items-center"
                    >
                      View details <ArrowUpRight className="ml-1 h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Scheduled Maintenance */}
        {systemStatus.maintenance.length > 0 && (
          <div className="max-w-5xl mx-auto mb-16">
            <h2 className="text-2xl font-bold mb-6">Scheduled Maintenance</h2>

            <div className="space-y-4">
              {systemStatus.maintenance.map((maintenance, _idx) => (
                <div
                  key={maintenance.id}
                  className="border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 rounded-xl overflow-hidden"
                >
                  <div className="p-4 md:p-6">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{maintenance.title}</h3>
                      <div className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {maintenance.status === "scheduled"
                          ? "Scheduled"
                          : maintenance.status === "in_progress"
                            ? "In Progress"
                            : "Completed"}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {maintenance.date}, {maintenance.time}
                    </p>
                    <p className="text-sm mb-3">{maintenance.description}</p>
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                        Expected Impact: {maintenance.impact}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subscribe to Updates */}
        <div className="max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
            <div className="relative z-10 text-center">
              <h3 className="text-xl font-bold mb-3">Stay Informed</h3>
              <p className="text-muted-foreground mb-6">
                Subscribe to receive notifications about system status changes and maintenance
                updates.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/status/subscribe"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Subscribe to Updates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
