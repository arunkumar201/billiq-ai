'use client';

import { Button } from '@billiq/ui/components/ui/button';
import {
  addEdge,
  Background,
  BackgroundVariant,
  Connection,
  Controls,
  Edge,
  MiniMap,
  Node,
  Panel,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Download,Play,Save,Settings,Trash2,Upload,Zap } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useCallback,useRef,useState } from 'react';
import { ConnectorConfig } from './connector-config';
import WorkflowNode from './custom-node';
import { WorkflowSidebar } from './workflow-sidebar';

const nodeTypes = {
  workflowNode: WorkflowNode,
};

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

let id = 0;
const getId = () => `node_${id++}`;

export function WorkflowBuilder() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  const { theme } = useTheme();
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({
      ...params,
      animated: true,
      style: { stroke: 'hsl(var(--primary))', strokeWidth: 2 },
    }, eds)),
    [setEdges],
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
    setIsConfigOpen(true);
  }, []);

  const onConfigSave = useCallback((nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...newData } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: getId(),
        type: 'workflowNode',
        position,
        data: { connectorId: type },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes],
  );

  const handleSave = () => {
    const flow = reactFlowInstance.toObject();
    console.log('Saving flow:', flow);
    // TODO: Save to database
  };

  const handleClearCanvas = () => {
    setNodes([]);
    setEdges([]);
  };

  return (
    <div className="flex h-screen w-full bg-background">
      {/* Main Canvas */}
      <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          className="bg-muted/30"
          defaultEdgeOptions={{
            animated: true,
            style: { strokeWidth: 2 },
          }}
        >
          {/* Top Toolbar */}
          <Panel position="top-left" className="m-4">
            <div className="flex items-center gap-2 bg-card border rounded-lg shadow-lg p-2">
              <Button 
                onClick={handleSave} 
                size="sm" 
                className="gap-2"
              >
                <Save className="w-4 h-4" />
                Save
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="gap-2"
              >
                <Play className="w-4 h-4" />
                Execute
              </Button>
              <div className="w-px h-6 bg-border" />
              <Button 
                size="sm" 
                variant="ghost"
                onClick={handleClearCanvas}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost">
                <Download className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost">
                <Upload className="w-4 h-4" />
              </Button>
            </div>
          </Panel>

          {/* Workflow Info */}
          <Panel position="top-center" className="m-4">
            <div className="bg-card border rounded-lg shadow-lg px-4 py-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">Untitled Workflow</span>
              </div>
            </div>
          </Panel>

          {/* Sidebar Toggle */}
          <Panel position="top-right" className="m-4">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="bg-card shadow-lg"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </Panel>

          <Controls 
            className="bg-card border rounded-lg shadow-lg"
            showInteractive={false}
          />
          <MiniMap 
            className="!bg-card !border-border rounded-lg shadow-lg" 
            maskColor={theme === 'dark' ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.8)'}
            nodeColor={(node) => {
              const connectorId = node.data?.connectorId as string | undefined;
              const type = connectorId?.split('-')[0];
              if (type === 'source') return '#3b82f6';
              if (type === 'action') return '#10b981';
              return '#f59e0b';
            }}
          />
          <Background 
            variant={BackgroundVariant.Dots} 
            gap={16} 
            size={1}
            color={theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
          />
        </ReactFlow>
      </div>

      {/* Right Sidebar */}
      {isSidebarOpen && (
        <div className="w-80 border-l bg-card shadow-xl">
          <WorkflowSidebar />
        </div>
      )}

      {/* Configuration Modal */}
      <ConnectorConfig
        node={selectedNode}
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        onSave={onConfigSave}
      />
    </div>
  );
}

export default function WorkflowBuilderWrapper() {
  return (
    <ReactFlowProvider>
      <WorkflowBuilder />
    </ReactFlowProvider>
  );
}
