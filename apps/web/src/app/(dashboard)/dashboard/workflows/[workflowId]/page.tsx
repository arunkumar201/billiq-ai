import { WorkflowCanvas } from '@/components/workflows/workflow-canvas';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Workflow Editor | BilliqAI',
  description: 'Create and edit AI-powered workflows',
};

interface WorkflowEditorPageProps {
  params: {
    workflowId: string;
  };
}

// Server Component - fetches workflow data
export default async function WorkflowEditorPage({ params }: WorkflowEditorPageProps) {
  const { workflowId } = params;
  
  // TODO: Fetch workflow from database
  // const workflow = await getWorkflow(workflowId);
  
  return (
    <div className="fixed inset-0 top-0 left-0 right-0 bottom-0 bg-background">
      <WorkflowCanvas workflowId={workflowId} />
    </div>
  );
}
