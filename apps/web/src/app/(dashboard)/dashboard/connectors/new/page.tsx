"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@billiq/ui/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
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
import { Textarea } from "@billiq/ui/components/ui/textarea";
import { ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface ConnectorParam {
  name: string;
  label: string;
  type: string;
  required: boolean;
}

export default function NewConnectorPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState<ConnectorParam[]>([]);

  const handleBack = () => {
    router.back();
  };

  const handleAddParam = () => {
    setParams([...params, { name: "", label: "", type: "string", required: false }]);
  };

  const handleRemoveParam = (index: number) => {
    setParams(params.filter((_, i) => i !== index));
  };

  const handleParamChange = (index: number, field: keyof ConnectorParam, value: any) => {
    setParams((prevParams) => {
      const newParams = [...prevParams];
      if (newParams[index]) {
        newParams[index] = { ...newParams[index], [field]: value };
      }
      return newParams;
    });
  };

  const handleSave = () => {
    setIsLoading(true);
    // TODO: Call API to save connector
    console.log("Saving connector with params:", params);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard/workflows");
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader
        title="Create Custom Connector"
        description="Define a new connector to use in your workflows"
        action={{
          label: "Save Connector",
          onClick: handleSave,
          icon: Save,
        }}
      >
        <Button variant="outline" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Basic Details</CardTitle>
            <CardDescription>Information about your connector</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="e.g., Custom Slack Integration" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="What does this connector do?" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">Type</Label>
              <Select defaultValue="ACTION">
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOURCE">Source (Trigger)</SelectItem>
                  <SelectItem value="ACTION">Action (Perform Task)</SelectItem>
                  <SelectItem value="TRANSFORM">Transform (Process Data)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Configuration Parameters</CardTitle>
            <CardDescription>
              Define the inputs required for this connector (e.g., API Key, Channel ID)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {params.map((param, index) => (
              <div key={index} className="flex gap-4 items-start p-4 border rounded-lg bg-muted/30">
                <div className="grid gap-4 flex-1 md:grid-cols-3">
                  <div className="grid gap-2">
                    <Label>Parameter Name (Key)</Label>
                    <Input 
                      value={param.name} 
                      onChange={(e) => handleParamChange(index, "name", e.target.value)}
                      placeholder="e.g., api_key" 
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Label (Display Name)</Label>
                    <Input 
                      value={param.label} 
                      onChange={(e) => handleParamChange(index, "label", e.target.value)}
                      placeholder="e.g., API Key" 
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Type</Label>
                    <Select 
                      value={param.type} 
                      onValueChange={(val) => handleParamChange(index, "type", val)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="string">String</SelectItem>
                        <SelectItem value="number">Number</SelectItem>
                        <SelectItem value="boolean">Boolean</SelectItem>
                        <SelectItem value="secret">Secret</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-destructive mt-8"
                  onClick={() => handleRemoveParam(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" onClick={handleAddParam} className="w-full gap-2 border-dashed">
              <Plus className="w-4 h-4" />
              Add Parameter
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Configuration</CardTitle>
            <CardDescription>
              Define how to call the external service
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="endpoint">API Endpoint URL</Label>
              <Input id="endpoint" placeholder="https://api.example.com/v1/resource" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="method">HTTP Method</Label>
              <Select defaultValue="POST">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GET">GET</SelectItem>
                  <SelectItem value="POST">POST</SelectItem>
                  <SelectItem value="PUT">PUT</SelectItem>
                  <SelectItem value="DELETE">DELETE</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
