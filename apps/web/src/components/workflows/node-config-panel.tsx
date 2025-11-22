'use client';

import { Button } from '@billiq/ui/components/ui/button';
import { Input } from '@billiq/ui/components/ui/input';
import { Label } from '@billiq/ui/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@billiq/ui/components/ui/select';
import { Node } from '@xyflow/react';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NodeConfigPanelProps {
  node: Node;
  onClose: () => void;
  onUpdate: (config: Record<string, any>) => void;
}

export function NodeConfigPanel({ node, onClose, onUpdate }: NodeConfigPanelProps) {
  const { connector, config: initialConfig } = node.data;
  const [config, setConfig] = useState<Record<string, any>>(initialConfig || {});

  useEffect(() => {
    setConfig(initialConfig || {});
  }, [initialConfig, node.id]);

  if (!connector) return null;

  const Icon = connector.icon;

  const handleSave = () => {
    onUpdate(config);
    onClose();
  };

  return (
    <div className="absolute top-0 right-0 w-96 h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500 text-white">
              {Icon && typeof Icon === 'function' ? (
                <Icon className="w-5 h-5" />
              ) : (
                <div className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                {connector.label}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configure node settings
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {connector.description}
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {connector.params.map((param) => (
          <div key={param.name} className="space-y-2">
            <Label htmlFor={param.name} className="text-sm font-medium">
              {param.label}
              {param.required && <span className="text-red-500 ml-1">*</span>}
            </Label>

            {param.type === 'select' ? (
              <Select
                value={config[param.name] || param.defaultValue || ''}
                onValueChange={(value) => setConfig({ ...config, [param.name]: value })}
              >
                <SelectTrigger className="bg-slate-50 dark:bg-slate-950">
                  <SelectValue placeholder={`Select ${param.label.toLowerCase()}`} />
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
                className="bg-slate-50 dark:bg-slate-950"
              />
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
        <Button variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button onClick={handleSave} className="flex-1 bg-indigo-600 hover:bg-indigo-700">
          Save Changes
        </Button>
      </div>
    </div>
  );
}
