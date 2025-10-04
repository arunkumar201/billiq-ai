import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Progress } from "@billiq/ui/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@billiq/ui/components/ui/table";
import { AlertCircle, Calendar, CheckCircle, CreditCard, Download, Receipt } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Billing & Usage | Billiq AI",
  description: "Manage your subscription and view usage statistics",
};

export default function BillingPage() {
  // Mock billing data
  const subscription = {
    plan: "Pro Plan",
    status: "Active",
    nextBilling: "2024-02-15",
    amount: "$29.99",
    period: "monthly",
  };

  const usage = {
    imageGenerations: { current: 450, limit: 1000 },
    apiCalls: { current: 8500, limit: 10000 },
    storage: { current: 2.1, limit: 5.0 },
  };

  const invoices = [
    { id: "INV-001", date: "2024-01-15", amount: "$29.99", status: "Paid" },
    { id: "INV-002", date: "2023-12-15", amount: "$29.99", status: "Paid" },
    { id: "INV-003", date: "2023-11-15", amount: "$29.99", status: "Paid" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Billing & Usage</h1>
          <p className="text-muted-foreground">Manage your subscription and monitor usage</p>
        </div>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Current Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold">{subscription.plan}</h3>
                <Badge variant={subscription.status === "Active" ? "default" : "secondary"}>
                  {subscription.status}
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Next billing: {subscription.nextBilling} • {subscription.amount}/
                {subscription.period}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Change Plan</Button>
              <Button>Manage Billing</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Statistics */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Image Generations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{usage.imageGenerations.current}</span>
                <span className="text-sm text-muted-foreground">
                  of {usage.imageGenerations.limit.toLocaleString()}
                </span>
              </div>
              <Progress
                value={(usage.imageGenerations.current / usage.imageGenerations.limit) * 100}
              />
              <p className="text-sm text-muted-foreground">
                {usage.imageGenerations.limit - usage.imageGenerations.current} remaining
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">API Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {usage.apiCalls.current.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">
                  of {usage.apiCalls.limit.toLocaleString()}
                </span>
              </div>
              <Progress value={(usage.apiCalls.current / usage.apiCalls.limit) * 100} />
              <p className="text-sm text-muted-foreground">
                {(usage.apiCalls.limit - usage.apiCalls.current).toLocaleString()} remaining
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Storage Used</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{usage.storage.current} GB</span>
                <span className="text-sm text-muted-foreground">of {usage.storage.limit} GB</span>
              </div>
              <Progress value={(usage.storage.current / usage.storage.limit) * 100} />
              <p className="text-sm text-muted-foreground">
                {usage.storage.limit - usage.storage.current} GB remaining
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                Billing History
              </CardTitle>
              <CardDescription>Your recent invoices and payment history</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-mono">{invoice.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      {invoice.date}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{invoice.amount}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {invoice.status === "Paid" ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-yellow-500" />
                      )}
                      <Badge variant={invoice.status === "Paid" ? "default" : "secondary"}>
                        {invoice.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
