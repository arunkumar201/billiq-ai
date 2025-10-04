import { Avatar, AvatarFallback } from "@billiq/ui/components/ui/avatar";
import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Input } from "@billiq/ui/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@billiq/ui/components/ui/table";
import { Crown, Mail, Plus, Settings, Shield, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team Settings | Billiq AI",
  description: "Manage your team members and permissions",
};

export default function TeamSettingsPage() {
  // Mock team data
  const teamMembers = [
    { id: 1, name: "John Smith", email: "john@company.com", role: "Owner", status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@company.com", role: "Admin", status: "Active" },
    { id: 3, name: "Mike Chen", email: "mike@company.com", role: "Member", status: "Active" },
    { id: 4, name: "Lisa Brown", email: "lisa@company.com", role: "Member", status: "Pending" },
  ];

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Owner":
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case "Admin":
        return <Shield className="h-4 w-4 text-blue-500" />;
      case "Member":
        return <Users className="h-4 w-4 text-gray-500" />;
      default:
        return null;
    }
  };

  const getRoleBadge = (role: string) => {
    const variant = role === "Owner" ? "default" : role === "Admin" ? "secondary" : "outline";
    return <Badge variant={variant}>{role}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variant = status === "Active" ? "default" : "secondary";
    return <Badge variant={variant}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">Manage your team members and their permissions</p>
        </div>
      </div>

      {/* Invite Member */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Invite Team Member
          </CardTitle>
          <CardDescription>Send an invitation to add a new member to your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Enter email address..." />
            </div>
            <Button>
              <Mail className="h-4 w-4 mr-2" />
              Send Invite
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Team Members List */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members ({teamMembers.length})</CardTitle>
          <CardDescription>Manage your team members and their access levels</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getRoleIcon(member.role)}
                      {getRoleBadge(member.role)}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(member.status)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Role Permissions */}
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
          <CardDescription>Overview of what each role can do in your workspace</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-yellow-500" />
                  <h4 className="font-medium">Owner</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Full access to all features and settings
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-blue-500" />
                  <h4 className="font-medium">Admin</h4>
                </div>
                <p className="text-sm text-muted-foreground">Can manage team and most settings</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gray-500" />
                  <h4 className="font-medium">Member</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Can use features but cannot manage settings
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
