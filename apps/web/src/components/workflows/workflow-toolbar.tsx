'use client';

import { Button } from '@billiq/ui/components/ui/button';
import { Download, PanelRightClose, PanelRightOpen, Play, Save, Trash2, Upload, Zap } from 'lucide-react';

interface WorkflowToolbarProps {
  onSave: () => void;
  onExecute: () => void;
  onClear: () => void;
  onTogglePanel: () => void;
  isPanelOpen: boolean;
}

export function WorkflowToolbar({
  onSave,
  onExecute,
  onClear,
  onTogglePanel,
  isPanelOpen,
}: WorkflowToolbarProps) {
  return (
    <div className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-4 shadow-sm">
      {/* Left Section - Branding */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Untitled Workflow
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Last saved: Never
            </div>
          </div>
        </div>
      </div>

      {/* Center Section - Actions */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onSave}
          size="sm"
          className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          <Save className="w-4 h-4" />
          Save
        </Button>
        <Button
          onClick={onExecute}
          size="sm"
          variant="default"
          className="gap-2 bg-green-600 hover:bg-green-700 text-white"
        >
          <Play className="w-4 h-4" />
          Execute
        </Button>
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-800" />
        <Button onClick={onClear} size="sm" variant="ghost" className="gap-2">
          <Trash2 className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="ghost" className="gap-2">
          <Download className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="ghost" className="gap-2">
          <Upload className="w-4 h-4" />
        </Button>
      </div>

      {/* Right Section - Panel Toggle */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onTogglePanel}
          size="sm"
          variant="outline"
          className="gap-2"
        >
          {isPanelOpen ? (
            <>
              <PanelRightClose className="w-4 h-4" />
              Hide Panel
            </>
          ) : (
            <>
              <PanelRightOpen className="w-4 h-4" />
              Show Panel
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
