import { getConnector } from "@/lib/workflows/registry";
import { Button } from "@billiq/ui/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@billiq/ui/components/ui/dialog";
import { Input } from "@billiq/ui/components/ui/input";
import { Label } from "@billiq/ui/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@billiq/ui/components/ui/select";
import { Node } from "@xyflow/react";
import { useEffect, useState } from "react";

interface ConnectorConfigProps {
  node: Node | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (nodeId: string, data: any) => void;
}

export function ConnectorConfig({ node, isOpen, onClose, onSave }: ConnectorConfigProps) {
  const [config, setConfig] = useState<Record<string, any>>({});

  useEffect(() => {
    if (node?.data) {
      setConfig(node.data);
    }
  }, [node]);

  if (!node) return null;

  const connectorId = node.data.connectorId as string;
  const connector = getConnector(connectorId);

  if (!connector) return null;

  const handleSave = () => {
    onSave(node.id, config);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <connector.icon className="w-5 h-5" />
            Configure {connector.label}
          </DialogTitle>
          <DialogDescription>
            {connector.description}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {connector.params.map((param) => (
            <div key={param.name} className="grid gap-2">
              <Label htmlFor={param.name} className="flex items-center gap-1">
                {param.label}
                {param.required && <span className="text-destructive">*</span>}
              </Label>
              
              {param.type === 'select' ? (
                <Select
                  value={config[param.name] || param.defaultValue}
                  onValueChange={(value) => setConfig({ ...config, [param.name]: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {param.options?.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id={param.name}
                  type={param.type === 'number' ? 'number' : 'text'}
                  value={config[param.name] || ''}
                  onChange={(e) => setConfig({ ...config, [param.name]: e.target.value })}
                  placeholder={`Enter ${param.label.toLowerCase()}`}
                />
              )}
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
