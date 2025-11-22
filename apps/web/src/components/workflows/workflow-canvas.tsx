'use client';

import { NodeConfigPanel } from '@/components/workflows/node-config-panel';
import WorkflowNode from '@/components/workflows/workflow-node';
import { WorkflowNodePanel } from '@/components/workflows/workflow-node-panel';
import { WorkflowToolbar } from '@/components/workflows/workflow-toolbar';
import {
    addEdge,
    Background,
    BackgroundVariant,
    Connection,
    Controls,
    MarkerType,
    MiniMap,
    Node,
    ReactFlow,
    ReactFlowProvider,
    useEdgesState,
    useNodesState,
    useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useTheme } from 'next-themes';
import { useCallback, useMemo, useRef, useState } from 'react';

const nodeTypes = {
  custom: WorkflowNode,
};

const defaultEdgeOptions = {
  animated: true,
  style: { 
    strokeWidth: 2,
    stroke: '#6366f1',
  },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: '#6366f1',
  },
};

interface WorkflowCanvasProps {
  workflowId: string;
}

function WorkflowCanvasInner({ workflowId }: WorkflowCanvasProps) {
  const { theme } = useTheme();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const { screenToFlowPosition } = useReactFlow();

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const connectorData = event.dataTransfer.getData('application/reactflow');
      if (!connectorData) return;

      const connector = JSON.parse(connectorData);
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: `node-${Date.now()}`,
        type: 'custom',
        position,
        data: {
          connector,
          config: {},
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes],
  );

  const handleSave = useCallback(() => {
    const workflow = {
      id: workflowId,
      nodes,
      edges,
    };
    console.log('Saving workflow:', workflow);
    // TODO: Save to API
  }, [workflowId, nodes, edges]);

  const handleExecute = useCallback(() => {
    console.log('Executing workflow:', { nodes, edges });
    // TODO: Execute workflow
  }, [nodes, edges]);

  const handleClear = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
  }, [setNodes, setEdges]);

  const proOptions = useMemo(() => ({ hideAttribution: true }), []);

  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 dark:bg-slate-950">
      {/* Top Toolbar */}
      <WorkflowToolbar
        onSave={handleSave}
        onExecute={handleExecute}
        onClear={handleClear}
        onTogglePanel={() => setIsPanelOpen(!isPanelOpen)}
        isPanelOpen={isPanelOpen}
      />

      {/* Main Canvas Area */}
      <div className="flex-1 flex relative">
        <div className="flex-1 relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            proOptions={proOptions}
            fitView
            className="bg-slate-50 dark:bg-slate-950"
            minZoom={0.2}
            maxZoom={4}
            defaultViewport={{ x: 0, y: 0, zoom: 1 }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              color={theme === 'dark' ? '#334155' : '#cbd5e1'}
              className="bg-slate-50 dark:bg-slate-950"
            />
            <Controls
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg"
              showInteractive={false}
            />
            <MiniMap
              className="!bg-white dark:!bg-slate-900 !border !border-slate-200 dark:!border-slate-800 rounded-lg shadow-lg"
              maskColor={theme === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(248, 250, 252, 0.8)'}
              nodeColor={(node) => {
                const type = node.data?.connector?.type;
                if (type === 'SOURCE') return '#3b82f6';
                if (type === 'ACTION') return '#10b981';
                if (type === 'TRANSFORM') return '#f59e0b';
                return '#6366f1';
              }}
            />
          </ReactFlow>
        </div>

        {/* Right Panel - Node Library */}
        {isPanelOpen && (
          <div className="w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
            <WorkflowNodePanel />
          </div>
        )}

        {/* Node Configuration Panel */}
        {selectedNode && (
          <NodeConfigPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            onUpdate={(data: any) => {
              setNodes((nds) =>
                nds.map((n) =>
                  n.id === selectedNode.id
                    ? { ...n, data: { ...n.data, config: data } }
                    : n
                )
              );
            }}
          />
        )}
      </div>
    </div>
  );
}

export function WorkflowCanvas(props: WorkflowCanvasProps) {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
