import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolWorkspaceShell from '@/components/ToolWorkspaceShell';
import CvMakerTool from '@/components/tools/CvMakerTool';
import { TOOL_SHELLS } from '@/lib/site-data';

const tool = TOOL_SHELLS.find((t) => t.slug === 'cv-maker');

export const metadata: Metadata = {
  title: tool?.seoTitle || 'CV & Resume Maker',
  description: tool?.seoDescription,
};

export default function CvMakerPage() {
  if (!tool) notFound();
  return (
    <ToolWorkspaceShell tool={tool}>
      <CvMakerTool />
    </ToolWorkspaceShell>
  );
}
