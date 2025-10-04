"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import type { MCPServer } from "@/lib/stores/types";
import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Input } from "@billiq/ui/components/ui/input";
import { Label } from "@billiq/ui/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@billiq/ui/components/ui/select";
import { Switch } from "@billiq/ui/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@billiq/ui/components/ui/tabs";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Gamepad2,
  Hash,
  Link,
  MessageSquare,
  Plus,
  Server,
  Settings,
  Shield,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

// Mock data for demonstration
const mockServers: MCPServer[] = [
  {
    id: "1",
    name: "Minecraft Creative Server",
    type: "minecraft",
    status: "connected",
    endpoint: "wss://mc-creative.example.com:25565",
    lastPingAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    config: {
      version: "1.20.4",
      maxPlayers: 100,
      gameMode: "creative",
    },
  },
  {
    id: "2",
    name: "Discord Bot Integration",
    type: "discord",
    status: "disconnected",
    endpoint: "https://discord-bot.example.com/webhook",
    lastPingAt: new Date(Date.now() - 3600000),
    createdAt: new Date(),
    updatedAt: new Date(),
    config: {
      guildId: "1234567890",
      channelId: "0987654321",
    },
  },
];

export default function MCPServersPage() {
  const router = useRouter();
  const [servers, setServers] = useState<MCPServer[]>(mockServers);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type: "minecraft" as MCPServer["type"],
    endpoint: "",
    apiKey: "",
  });

  const handleAddServer = () => {
    if (!formData.name || !formData.endpoint) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newServer: MCPServer = {
      id: crypto.randomUUID(),
      name: formData.name,
      type: formData.type,
      status: "disconnected",
      endpoint: formData.endpoint,
      apiKey: formData.apiKey,
      config: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setServers([...servers, newServer]);
    setShowAddForm(false);
    setFormData({ name: "", type: "minecraft", endpoint: "", apiKey: "" });
    toast.success("MCP server added successfully");
  };

  const toggleServerStatus = (serverId: string) => {
    setServers(
      servers.map((server) => {
        if (server.id === serverId) {
          const newStatus = server.status === "connected" ? "disconnected" : "connected";
          toast.success(`Server ${newStatus === "connected" ? "connected" : "disconnected"}`);
          return { ...server, status: newStatus, lastPingAt: new Date() };
        }
        return server;
      }),
    );
  };

  const getServerIcon = (type: MCPServer["type"]) => {
    switch (type) {
      case "minecraft":
        return Gamepad2;
      case "discord":
        return MessageSquare;
      case "slack":
        return Hash;
      default:
        return Server;
    }
  };

  const getStatusColor = (status: MCPServer["status"]) => {
    switch (status) {
      case "connected":
        return "text-green-500";
      case "disconnected":
        return "text-gray-500";
      case "error":
        return "text-red-500";
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="MCP Servers"
        description="Connect chatbots to external servers using Message Control Protocol"
        icon={Server}
        action={{
          label: "Add Server",
          onClick: () => setShowAddForm(true),
          icon: Plus,
        }}
      >
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add MCP Server</CardTitle>
            <CardDescription>
              Configure a new Message Control Protocol server connection
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="server-name">Server Name</Label>
                <Input
                  id="server-name"
                  placeholder="e.g., Production Minecraft Server"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  aria-required="true"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="server-type">Server Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: MCPServer["type"]) =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger id="server-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minecraft">Minecraft Server</SelectItem>
                    <SelectItem value="discord">Discord Bot</SelectItem>
                    <SelectItem value="slack">Slack Integration</SelectItem>
                    <SelectItem value="custom">Custom Server</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endpoint">Endpoint URL</Label>
                <Input
                  id="endpoint"
                  placeholder="wss://example.com:25565"
                  value={formData.endpoint}
                  onChange={(e) => setFormData({ ...formData, endpoint: e.target.value })}
                  aria-required="true"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="api-key">API Key (Optional)</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Enter API key if required"
                  value={formData.apiKey}
                  onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddServer}>Add Server</Button>
          </CardFooter>
        </Card>
      )}

      <Tabs defaultValue="servers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="servers">Active Servers</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
        </TabsList>

        <TabsContent value="servers" className="space-y-4">
          {servers.length === 0 ? (
            <EmptyState
              icon={Server}
              title="No MCP servers configured"
              description="Add your first Message Control Protocol server to enable external integrations"
              action={{
                label: "Add Your First Server",
                onClick: () => setShowAddForm(true),
                icon: Plus,
              }}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {servers.map((server) => {
                const Icon = getServerIcon(server.type);
                return (
                  <Card key={server.id} className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                        </div>
                        <Badge variant={server.status === "connected" ? "default" : "secondary"}>
                          {server.status}
                        </Badge>
                      </div>
                      <CardTitle className="mt-4">{server.name}</CardTitle>
                      <CardDescription className="text-xs">{server.endpoint}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Type</span>
                          <span className="font-medium capitalize">{server.type}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Status</span>
                          <div className="flex items-center gap-2">
                            <div
                              className={cn("h-2 w-2 rounded-full", {
                                "bg-green-500": server.status === "connected",
                                "bg-gray-500": server.status === "disconnected",
                                "bg-red-500": server.status === "error",
                              })}
                            />
                            <span className={getStatusColor(server.status)}>{server.status}</span>
                          </div>
                        </div>
                        {server.lastPingAt && (
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">Last Ping</span>
                            <span className="text-xs">
                              {new Date(server.lastPingAt).toLocaleTimeString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => toggleServerStatus(server.id)}
                      >
                        {server.status === "connected" ? "Disconnect" : "Connect"}
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        Configure
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="configuration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Global Configuration</CardTitle>
              <CardDescription>Configure default settings for all MCP servers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-reconnect</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically reconnect to servers when connection is lost
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Health checks</Label>
                  <p className="text-sm text-muted-foreground">
                    Perform regular health checks on connected servers
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Debug logging</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable detailed logging for debugging purposes
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure security options for MCP connections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20">
                <Shield className="h-4 w-4 text-amber-600" />
                <p className="text-sm">
                  All connections use TLS encryption and API key authentication
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="rate-limit">Rate Limiting</Label>
                <Select defaultValue="1000">
                  <SelectTrigger id="rate-limit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="100">100 requests/minute</SelectItem>
                    <SelectItem value="500">500 requests/minute</SelectItem>
                    <SelectItem value="1000">1000 requests/minute</SelectItem>
                    <SelectItem value="5000">5000 requests/minute</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Message Control Protocol (MCP)</CardTitle>
              <CardDescription>
                Learn how to integrate your chatbots with external services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <h3 className="text-base font-semibold">What is MCP?</h3>
                <p className="text-sm text-muted-foreground">
                  Message Control Protocol (MCP) is a standardized way to connect your AI chatbots
                  with external services like game servers, communication platforms, and custom
                  applications. It provides real-time bidirectional communication with event
                  handling and state management.
                </p>

                <h3 className="text-base font-semibold mt-4">Supported Integrations</h3>
                <div className="grid gap-3 mt-2">
                  <div className="flex gap-3">
                    <Gamepad2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Minecraft Servers</h4>
                      <p className="text-xs text-muted-foreground">
                        Connect to Minecraft servers for in-game AI assistants and automation
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Discord Bots</h4>
                      <p className="text-xs text-muted-foreground">
                        Deploy chatbots as Discord bots for community engagement
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Hash className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium">Slack Integrations</h4>
                      <p className="text-xs text-muted-foreground">
                        Add AI assistants to Slack workspaces for team productivity
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-base font-semibold mt-4">Implementation Example</h3>
                <div className="rounded-lg bg-muted p-4 font-mono text-xs">
                  <pre>{`// Example MCP client implementation
const mcp = new MCPClient({
  endpoint: 'wss://server.example.com',
  apiKey: process.env.MCP_API_KEY,
  handlers: {
    onMessage: (msg) => chatbot.respond(msg),
    onError: (err) => console.error(err),
  }
});

await mcp.connect();
await mcp.subscribe('chat-events');`}</pre>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>API Reference</CardTitle>
              <CardDescription>Complete API documentation for MCP integration</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                <Link className="h-4 w-4 mr-2" />
                View Full API Documentation
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
