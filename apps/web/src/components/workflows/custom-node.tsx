import { BUILTIN_CONNECTORS, getConnector } from '@/lib/workflows/registry';
import { cn } from '@billiq/ui/lib/utils';
import { Handle, NodeProps, Position } from '@xyflow/react';
import { AlertCircle, CheckCircle2, Settings } from 'lucide-react';
import { memo } from 'react';

const WorkflowNode = ({ data, selected }: NodeProps) => {
  const connectorId = data.connectorId as string;
  const connector = getConnector(connectorId, BUILTIN_CONNECTORS);

  if (!connector) {
    return (
      <div className="px-4 py-2 shadow-md rounded-md bg-destructive text-destructive-foreground border-2 border-destructive">
        <AlertCircle className="w-4 h-4" />
      </div>
    );
  }

  const Icon = connector.icon;
  const isSource = connector.type === 'SOURCE';
  const isAction = connector.type === 'ACTION';
  const isConfigured = data.configured || false;

  return (
    <div
      className={cn(
        "relative bg-card border-2 rounded-xl shadow-lg transition-all min-w-[240px]",
        selected 
          ? "border-primary ring-4 ring-primary/20 shadow-xl scale-105" 
          : "border-border hover:border-primary/50 hover:shadow-xl",
      )}
    >
      {/* Top Handle */}
      {!isSource && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-4 h-4 !bg-primary border-2 border-background !rounded-full"
        />
      )}
      
      {/* Node Header */}
      <div className={cn(
        "px-4 py-3 rounded-t-xl border-b",
        isSource ? "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900" :
        isAction ? "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900" :
        "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900"
      )}>
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2.5 rounded-lg shadow-sm",
            isSource ? "bg-blue-500 text-white" :
            isAction ? "bg-green-500 text-white" :
            "bg-orange-500 text-white"
          )}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm truncate">{connector.label}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide">{connector.type}</div>
          </div>
          {isConfigured && (
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          )}
        </div>
      </div>

      {/* Node Body */}
      <div className="px-4 py-3">
        <p className="text-xs text-muted-foreground line-clamp-2">{connector.description}</p>
      </div>

      {/* Bottom Handle */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-4 h-4 !bg-primary border-2 border-background !rounded-full"
      />

      {/* Settings Indicator */}
      <div className="absolute -top-2 -right-2 bg-background rounded-full p-1 shadow-md border">
        <Settings className="w-3 h-3 text-muted-foreground" />
      </div>
    </div>
  );
};

export default memo(WorkflowNode);
