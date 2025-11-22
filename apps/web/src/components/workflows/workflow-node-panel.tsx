'use client';

import { BUILTIN_CONNECTORS, getAllConnectors } from '@/lib/workflows/registry';
import { Connector } from '@/lib/workflows/types';
import { Input } from '@billiq/ui/components/ui/input';
import { ScrollArea } from '@billiq/ui/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@billiq/ui/components/ui/tabs';
import { Loader2, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

export function WorkflowNodePanel() {
  const [connectors, setConnectors] = useState<Connector[]>(BUILTIN_CONNECTORS);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadConnectors() {
      try {
        const allConnectors = await getAllConnectors();
        setConnectors(allConnectors);
      } catch (error) {
        console.error('Failed to load connectors:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadConnectors();
  }, []);

  const onDragStart = (event: React.DragEvent, connector: Connector) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(connector));
    event.dataTransfer.effectAllowed = 'move';
  };

  const filteredConnectors = connectors.filter((c) =>
    c.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sources = filteredConnectors.filter((c) => c.type === 'SOURCE');
  const actions = filteredConnectors.filter((c) => c.type === 'ACTION');
  const transforms = filteredConnectors.filter((c) => c.type === 'TRANSFORM');

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Nodes
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
          />
        </div>
      </div>

      {/* Node List */}
      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full grid grid-cols-4 m-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="sources">Sources</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
              <TabsTrigger value="transforms">AI</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="p-4 pt-0 space-y-2">
              {filteredConnectors.map((connector) => (
                <NodeCard key={connector.id} connector={connector} onDragStart={onDragStart} />
              ))}
            </TabsContent>

            <TabsContent value="sources" className="p-4 pt-0 space-y-2">
              {sources.map((connector) => (
                <NodeCard key={connector.id} connector={connector} onDragStart={onDragStart} />
              ))}
            </TabsContent>

            <TabsContent value="actions" className="p-4 pt-0 space-y-2">
              {actions.map((connector) => (
                <NodeCard key={connector.id} connector={connector} onDragStart={onDragStart} />
              ))}
            </TabsContent>

            <TabsContent value="transforms" className="p-4 pt-0 space-y-2">
              {transforms.map((connector) => (
                <NodeCard key={connector.id} connector={connector} onDragStart={onDragStart} />
              ))}
            </TabsContent>
          </Tabs>
        )}
      </ScrollArea>
    </div>
  );
}

function NodeCard({
  connector,
  onDragStart,
}: {
  connector: Connector;
  onDragStart: (event: React.DragEvent, connector: Connector) => void;
}) {
  const Icon = connector.icon;
  const colorClass =
    connector.type === 'SOURCE'
      ? 'bg-blue-500'
      : connector.type === 'ACTION'
      ? 'bg-green-500'
      : 'bg-orange-500';

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, connector)}
      className="group flex items-start gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all cursor-grab active:cursor-grabbing"
    >
      <div className={`p-2 rounded-lg ${colorClass} text-white shrink-0`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
          {connector.label}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
          {connector.description}
        </div>
      </div>
    </div>
  );
}
