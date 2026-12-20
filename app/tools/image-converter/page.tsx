import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ToolWorkspaceShell from '@/components/ToolWorkspaceShell';
import ImageConverterTool from '@/components/tools/ImageConverterTool';
import { TOOL_SHELLS } from '@/lib/site-data';

const tool = TOOL_SHELLS.find((t) => t.slug === 'image-converter');

export const metadata: Metadata = {
  title: tool?.seoTitle || 'Image Format & WebP Converter',
  description: tool?.seoDescription,
};

export default function ImageConverterPage() {
  if (!tool) notFound();
  return (
    <ToolWorkspaceShell tool={tool}>
      <ImageConverterTool />
    </ToolWorkspaceShell>
  );
}
