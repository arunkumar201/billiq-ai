import { BUILTIN_CONNECTORS, getAllConnectors } from '@/lib/workflows/registry';
import { Connector } from '@/lib/workflows/types';
import { Card, CardContent, CardHeader, CardTitle } from '@billiq/ui/components/ui/card';
import { ScrollArea } from '@billiq/ui/components/ui/scroll-area';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function WorkflowSidebar() {
  const [connectors, setConnectors] = useState<Connector[]>(BUILTIN_CONNECTORS);
  const [isLoading, setIsLoading] = useState(true);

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

  const onDragStart = (event: React.DragEvent, connectorId: string) => {
    event.dataTransfer.setData('application/reactflow', connectorId);
    event.dataTransfer.effectAllowed = 'move';
  };

  const sources = connectors.filter(c => c.type === 'SOURCE');
  const actions = connectors.filter(c => c.type === 'ACTION');
  const transforms = connectors.filter(c => c.type === 'TRANSFORM');

  return (
    <Card className="h-full border-l rounded-none border-y-0 border-r-0 w-80 flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center justify-between">
          Connectors
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        </CardTitle>
      </CardHeader>
      <ScrollArea className="flex-1">
        <CardContent className="space-y-6">
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground uppercase tracking-wider">Sources</h3>
            <div className="grid gap-3">
              {sources.map((connector) => (
                <div
                  key={connector.id}
                  className="flex items-center gap-3 p-3 border rounded-lg cursor-grab hover:bg-accent hover:text-accent-foreground transition-colors bg-card"
                  onDragStart={(event) => onDragStart(event, connector.id)}
                  draggable
                >
                  <div className="p-2 rounded-md bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <connector.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{connector.label}</div>
                    <div className="text-xs text-muted-foreground truncate">{connector.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {transforms.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground uppercase tracking-wider">Processing</h3>
              <div className="grid gap-3">
                {transforms.map((connector) => (
                  <div
                    key={connector.id}
                    className="flex items-center gap-3 p-3 border rounded-lg cursor-grab hover:bg-accent hover:text-accent-foreground transition-colors bg-card"
                    onDragStart={(event) => onDragStart(event, connector.id)}
                    draggable
                  >
                    <div className="p-2 rounded-md bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                      <connector.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{connector.label}</div>
                      <div className="text-xs text-muted-foreground truncate">{connector.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground uppercase tracking-wider">Actions</h3>
            <div className="grid gap-3">
              {actions.map((connector) => (
                <div
                  key={connector.id}
                  className="flex items-center gap-3 p-3 border rounded-lg cursor-grab hover:bg-accent hover:text-accent-foreground transition-colors bg-card"
                  onDragStart={(event) => onDragStart(event, connector.id)}
                  draggable
                >
                  <div className="p-2 rounded-md bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                    <connector.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{connector.label}</div>
                    <div className="text-xs text-muted-foreground truncate">{connector.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </ScrollArea>
    </Card>
  );
}
