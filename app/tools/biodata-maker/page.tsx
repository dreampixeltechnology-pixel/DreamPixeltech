import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolWorkspaceShell from '@/components/ToolWorkspaceShell';
import BiodataMakerTool from '@/components/tools/BiodataMakerTool';
import { TOOL_SHELLS } from '@/lib/site-data';

const tool = TOOL_SHELLS.find((t) => t.slug === 'biodata-maker');

export const metadata: Metadata = {
  title: tool?.seoTitle || 'Marriage & Personal Biodata Maker',
  description: tool?.seoDescription,
};

export default function BiodataMakerPage() {
  if (!tool) notFound();
  return (
    <ToolWorkspaceShell tool={tool}>
      <BiodataMakerTool />
    </ToolWorkspaceShell>
  );
}
