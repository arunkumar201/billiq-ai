'use client';

import { Handle, NodeProps, Position } from '@xyflow/react';
import { CheckCircle2, Settings2 } from 'lucide-react';

function WorkflowNode({ data, selected }: NodeProps) {
  const { connector, config } = data;
  
  if (!connector) {
    return (
      <div className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100 border-2 border-red-500">
        Invalid Node
      </div>
    );
  }

  const Icon = connector.icon;
  const isConfigured = config && Object.keys(config).length > 0;

  const colorClasses = {
    SOURCE: {
      bg: 'bg-blue-50 dark:bg-blue-950/30',
      border: 'border-blue-200 dark:border-blue-900',
      icon: 'bg-blue-500',
      text: 'text-blue-700 dark:text-blue-300',
    },
    ACTION: {
      bg: 'bg-green-50 dark:bg-green-950/30',
      border: 'border-green-200 dark:border-green-900',
      icon: 'bg-green-500',
      text: 'text-green-700 dark:text-green-300',
    },
    TRANSFORM: {
      bg: 'bg-orange-50 dark:bg-orange-950/30',
      border: 'border-orange-200 dark:border-orange-900',
      icon: 'bg-orange-500',
      text: 'text-orange-700 dark:text-orange-300',
    },
  };

  const colors = colorClasses[connector.type as keyof typeof colorClasses] || colorClasses.TRANSFORM;

  return (
    <div
      className={`
        relative min-w-[280px] rounded-xl border-2 bg-white dark:bg-slate-900 shadow-lg transition-all
        ${selected ? 'border-indigo-500 ring-4 ring-indigo-500/20 scale-105' : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'}
      `}
    >
      {/* Top Handle */}
      {connector.type !== 'SOURCE' && (
        <Handle
          type="target"
          position={Position.Top}
          className="!w-3 !h-3 !bg-indigo-500 !border-2 !border-white dark:!border-slate-900"
        />
      )}

      {/* Header */}
      <div className={`px-4 py-3 rounded-t-xl border-b ${colors.bg} ${colors.border}`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg ${colors.icon} text-white shadow-sm`}>
            {Icon && typeof Icon === 'function' ? (
              <Icon className="w-5 h-5" />
            ) : (
              <div className="w-5 h-5" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
              {connector.label}
            </div>
            <div className={`text-xs uppercase tracking-wider font-medium ${colors.text}`}>
              {connector.type}
            </div>
          </div>
          {isConfigured && (
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
          )}
        </div>
      </div>

      {/* Body */}
      <div className="px-4 py-3">
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
          {connector.description}
        </p>
        {isConfigured && (
          <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {Object.keys(config).length} parameter{Object.keys(config).length !== 1 ? 's' : ''} configured
            </div>
          </div>
        )}
      </div>

      {/* Bottom Handle */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-indigo-500 !border-2 !border-white dark:!border-slate-900"
      />

      {/* Settings Badge */}
      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-sm">
        <Settings2 className="w-3 h-3 text-slate-400" />
      </div>
    </div>
  );
}

export default WorkflowNode;
