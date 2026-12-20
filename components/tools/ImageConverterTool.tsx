'use client';

import { useState, useRef } from 'react';
import { Download, Image as ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';

type OutputFormat = 'image/webp' | 'image/jpeg' | 'image/png';

interface ConvertedItem {
  id: string;
  originalName: string;
  outputName: string;
  originalBytes: number;
  outputBytes: number;
  width: number;
  height: number;
  previewUrl: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageConverterTool() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [format, setFormat] = useState<OutputFormat>('image/webp');
  const [quality, setQuality] = useState(80);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [items, setItems] = useState<ConvertedItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const extMap: Record<OutputFormat, string> = {
    'image/webp': 'webp',
    'image/jpeg': 'jpg',
    'image/png': 'png',
  };

  async function processFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    setProcessing(true);

    const newResults: ConvertedItem[] = [];
    try {
      for (const file of Array.from(files).slice(0, 10)) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
          setError('Only JPG, PNG, and WebP images are supported.');
          continue;
        }
        const srcUrl = URL.createObjectURL(file);
        try {
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const el = new window.Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error(`Could not read ${file.name}`));
            el.src = srcUrl;
          });

          const scale = maxWidth > 0 && img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
          const width = Math.max(1, Math.round(img.naturalWidth * scale));
          const height = Math.max(1, Math.round(img.naturalHeight * scale));

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Image processing is not supported in this browser.');

          if (format === 'image/jpeg') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, width, height);
          }
          ctx.drawImage(img, 0, 0, width, height);

          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
              (result) => (result ? resolve(result) : reject(new Error('Conversion failed.'))),
              format,
              format === 'image/png' ? undefined : quality / 100
            );
          });

          const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
          newResults.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            originalName: file.name,
            outputName: `${baseName}.${extMap[format]}`,
            originalBytes: file.size,
            outputBytes: blob.size,
            width,
            height,
            previewUrl: URL.createObjectURL(blob),
          });
        } finally {
          URL.revokeObjectURL(srcUrl);
        }
      }
      if (newResults.length > 0) {
        setItems((prev) => [...newResults, ...prev]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while converting images.');
    } finally {
      setProcessing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function removeItem(id: string) {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((it) => it.id !== id);
    });
  }

  function clearAll() {
    items.forEach((it) => URL.revokeObjectURL(it.previewUrl));
    setItems([]);
    setError(null);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="ic-format" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Output Format
            </label>
            <select
              id="ic-format"
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none"
            >
              <option value="image/webp">WebP (Smallest &amp; Fast)</option>
              <option value="image/jpeg">JPEG / JPG (Universal)</option>
              <option value="image/png">PNG (Lossless)</option>
            </select>
          </div>
          <div>
            <label htmlFor="ic-quality" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Quality: <span className="text-[#F97316] tabular-nums">{quality}%</span>
            </label>
            <input
              id="ic-quality"
              type="range"
              min={40}
              max={95}
              value={quality}
              disabled={format === 'image/png'}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full mt-2 accent-[#F97316] disabled:opacity-40"
            />
          </div>
          <div>
            <label htmlFor="ic-width" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Max Width (px)
            </label>
            <select
              id="ic-width"
              value={maxWidth}
              onChange={(e) => setMaxWidth(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1A33] focus:border-[#F97316] focus:outline-none"
            >
              <option value={0}>Keep Original Size</option>
              <option value={1920}>1920 px (Full HD)</option>
              <option value={1600}>1600 px (Blog / Banner)</option>
              <option value={1200}>1200 px (Web Standard)</option>
              <option value={800}>800 px (Lightweight)</option>
            </select>
          </div>
        </div>

        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            processFiles(e.dataTransfer.files);
          }}
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F7F8FA] px-6 py-10 text-center transition-colors hover:border-[#F97316] hover:bg-orange-50/40"
        >
          {processing ? (
            <Loader2 className="h-8 w-8 animate-spin text-[#F97316] mb-3" aria-hidden="true" />
          ) : (
            <Upload className="h-8 w-8 text-[#F97316] mb-3" aria-hidden="true" />
          )}
          <p className="text-base font-bold text-slate-900">
            {processing ? 'Converting images...' : 'Drop images here or click to choose'}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Supports JPG, PNG, and WebP (up to 10 images at a time). Everything stays private on your device.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={(e) => processFiles(e.target.files)}
            className="sr-only"
          />
        </label>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
            {error}
          </div>
        )}
      </div>

      {items.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Converted Files ({items.length})
            </h2>
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-slate-500 hover:text-red-600"
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item) => {
              const savedPct = Math.round((1 - item.outputBytes / item.originalBytes) * 100);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.outputName}
                    className="h-20 w-20 shrink-0 rounded-lg object-cover border border-slate-200 bg-slate-100"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate text-sm font-bold text-slate-900">{item.outputName}</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {item.width} × {item.height} px · {formatBytes(item.originalBytes)} →{' '}
                      <strong className="text-slate-900">{formatBytes(item.outputBytes)}</strong>
                    </p>
                    <p className={`text-xs font-semibold ${savedPct >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {savedPct >= 0 ? `Saved ${savedPct}% size` : `${Math.abs(savedPct)}% larger`}
                    </p>
                    <div className="flex items-center gap-3 pt-1">
                      <a
                        href={item.previewUrl}
                        download={item.outputName}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C1A33] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#172A4F]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download
                      </a>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.outputName}`}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white/60 p-8 text-center text-sm text-slate-500">
          <ImageIcon className="mx-auto h-6 w-6 text-slate-400 mb-2" aria-hidden="true" />
          Converted images will appear here ready for instant download.
        </div>
      )}
    </div>
  );
}
