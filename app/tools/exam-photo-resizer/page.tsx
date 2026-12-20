import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolWorkspaceShell from '@/components/ToolWorkspaceShell';
import ExamPhotoResizerTool from '@/components/tools/ExamPhotoResizerTool';
import { TOOL_SHELLS } from '@/lib/site-data';

const tool = TOOL_SHELLS.find((t) => t.slug === 'exam-photo-resizer');

export const metadata: Metadata = {
  title: tool?.seoTitle || 'Exam Photo & Signature Resizer',
  description: tool?.seoDescription,
};

export default function ExamPhotoResizerPage() {
  if (!tool) notFound();
  return (
    <ToolWorkspaceShell tool={tool}>
      <ExamPhotoResizerTool />
    </ToolWorkspaceShell>
  );
}
