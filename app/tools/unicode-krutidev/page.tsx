import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolWorkspaceShell from '@/components/ToolWorkspaceShell';
import UnicodeKrutiDevTool from '@/components/tools/UnicodeKrutiDevTool';
import { TOOL_SHELLS } from '@/lib/site-data';

const tool = TOOL_SHELLS.find((t) => t.slug === 'unicode-krutidev');

export const metadata: Metadata = {
  title: tool?.seoTitle || 'Unicode to KrutiDev Converter',
  description: tool?.seoDescription,
};

export default function UnicodeKrutiDevPage() {
  if (!tool) notFound();
  return (
    <ToolWorkspaceShell tool={tool}>
      <UnicodeKrutiDevTool />
    </ToolWorkspaceShell>
  );
}
