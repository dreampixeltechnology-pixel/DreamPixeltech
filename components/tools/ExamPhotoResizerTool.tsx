'use client';

import { useState, useEffect, useRef } from 'react';
import { Download, Loader2, Upload } from 'lucide-react';

interface Preset {
  id: string;
  label: string;
  width: number;
  height: number;
  targetKb: number;
  note: string;
}

const EXAM_PRESETS: Preset[] = [
  { id: 'ssc-photo', label: 'SSC Passport Photo', width: 350, height: 450, targetKb: 45, note: '3.5 × 4.5 cm · 20–50 KB' },
  { id: 'ssc-sign', label: 'SSC / Exam Signature', width: 380, height: 150, targetKb: 18, note: '4 × 2 cm · 10–20 KB' },
  { id: 'rrb-photo', label: 'Railway (RRB) Photo', width: 320, height: 400, targetKb: 40, note: '35 × 45 mm · 20–50 KB' },
  { id: 'ibps-photo', label: 'Banking (IBPS / SBI) Photo', width: 200, height: 230, targetKb: 40, note: '200 × 230 px · 20–50 KB' },
  { id: 'ibps-sign', label: 'Banking Signature', width: 140, height: 60, targetKb: 18, note: '140 × 60 px · 10–20 KB' },
  { id: 'custom', label: 'Custom Dimensions', width: 350, height: 450, targetKb: 50, note: 'Set your own pixel & KB limit' },
];

export default function ExamPhotoResizerTool() {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [presetId, setPresetId] = useState('ssc-photo');
  const [width, setWidth] = useState(350);
  const [height, setHeight] = useState(450);
  const [targetKb, setTargetKb] = useState(45);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [stampName, setStampName] = useState('');
  const [stampDate, setStampDate] = useState('');

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBytes, setResultBytes] = useState<number>(0);
  const [usedQuality, setUsedQuality] = useState<number>(85);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function selectPreset(id: string) {
    setPresetId(id);
    const p = EXAM_PRESETS.find((x) => x.id === id);
    if (p && p.id !== 'custom') {
      setWidth(p.width);
      setHeight(p.height);
      setTargetKb(p.targetKb);
    }
  }

  useEffect(() => {
    if (!sourceFile) return;
    let cancelled = false;
    let createdObjectUrl = '';

    const run = async () => {
      setProcessing(true);
      setError(null);
      const srcUrl = URL.createObjectURL(sourceFile);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new window.Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error('Could not decode the selected image.'));
          el.src = srcUrl;
        });

        const safeW = Math.min(Math.max(Math.round(width) || 200, 60), 2000);
        const safeH = Math.min(Math.max(Math.round(height) || 200, 40), 2000);
        const canvas = document.createElement('canvas');
        canvas.width = safeW;
        canvas.height = safeH;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas is unavailable in this browser.');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, safeW, safeH);

        const hasStamp = Boolean(stampName.trim() || stampDate.trim());
        const stripHeight = hasStamp ? Math.max(32, Math.round(safeH * 0.16)) : 0;
        const drawH = safeH - stripHeight;

        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = safeW / drawH;
        let dx = 0;
        let dy = 0;
        let dw = safeW;
        let dh = drawH;

        if (fitMode === 'cover') {
          if (imgRatio > boxRatio) {
            dw = drawH * imgRatio;
            dx = (safeW - dw) / 2;
          } else {
            dh = safeW / imgRatio;
            dy = (drawH - dh) / 2;
          }
        } else {
          if (imgRatio > boxRatio) {
            dh = safeW / imgRatio;
            dy = (drawH - dh) / 2;
          } else {
            dw = drawH * imgRatio;
            dx = (safeW - dw) / 2;
          }
        }

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, safeW, drawH);
        ctx.clip();
        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();

        if (hasStamp) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, drawH, safeW, stripHeight);
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, drawH);
          ctx.lineTo(safeW, drawH);
          ctx.stroke();

          ctx.fillStyle = '#000000';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const fontSize = Math.max(10, Math.round(stripHeight * 0.34));
          ctx.font = `700 ${fontSize}px sans-serif`;

          if (stampName.trim() && stampDate.trim()) {
            ctx.fillText(stampName.trim().toUpperCase(), safeW / 2, drawH + stripHeight * 0.34);
            ctx.fillText(`DOP: ${stampDate.trim()}`, safeW / 2, drawH + stripHeight * 0.72);
          } else {
            ctx.fillText(
              stampName.trim() ? stampName.trim().toUpperCase() : `DOP: ${stampDate.trim()}`,
              safeW / 2,
              drawH + stripHeight * 0.5
            );
          }
        }

        // Binary search JPEG quality to meet target KB ceiling cleanly
        const targetBytes = Math.max(5, targetKb) * 1024;
        let lo = 0.12;
        let hi = 0.95;
        let bestBlob: Blob | null = null;
        let bestQ = hi;

        for (let step = 0; step < 7; step++) {
          const mid = (lo + hi) / 2;
          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error('Could not export image.'))),
              'image/jpeg',
              mid
            );
          });
          if (blob.size <= targetBytes) {
            bestBlob = blob;
            bestQ = mid;
            lo = mid;
          } else {
            hi = mid;
          }
        }

        if (!bestBlob) {
          bestBlob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error('Could not export image.'))),
              'image/jpeg',
              0.12
            );
          });
          bestQ = 0.12;
        }

        if (cancelled) return;
        createdObjectUrl = URL.createObjectURL(bestBlob);
        setResultUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return createdObjectUrl;
        });
        setResultBytes(bestBlob.size);
        setUsedQuality(Math.round(bestQ * 100));
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to resize image.');
        }
      } finally {
        URL.revokeObjectURL(srcUrl);
        if (!cancelled) setProcessing(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [sourceFile, width, height, targetKb, fitMode, stampName, stampDate]);

  const activePreset = EXAM_PRESETS.find((p) => p.id === presetId);
  const sizeKb = (resultBytes / 1024).toFixed(1);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5">
        <div>
          <p className="block text-sm font-semibold text-slate-800 mb-2">Choose Exam Preset</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {EXAM_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id)}
                className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  presetId === p.id
                    ? 'border-[#F97316] bg-orange-50/70 text-[#0C1A33]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                <p className="text-xs font-bold leading-snug">{p.label}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{p.note}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="ex-w" className="block text-xs font-semibold text-slate-700 mb-1">
              Width (px)
            </label>
            <input
              id="ex-w"
              type="number"
              min={60}
              max={2000}
              value={width}
              onChange={(e) => {
                setPresetId('custom');
                setWidth(Number(e.target.value));
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="ex-h" className="block text-xs font-semibold text-slate-700 mb-1">
              Height (px)
            </label>
            <input
              id="ex-h"
              type="number"
              min={40}
              max={2000}
              value={height}
              onChange={(e) => {
                setPresetId('custom');
                setHeight(Number(e.target.value));
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="ex-kb" className="block text-xs font-semibold text-slate-700 mb-1">
              Max KB
            </label>
            <input
              id="ex-kb"
              type="number"
              min={5}
              max={500}
              value={targetKb}
              onChange={(e) => setTargetKb(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="ex-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Name on Photo (optional)
            </label>
            <input
              id="ex-name"
              type="text"
              placeholder="e.g. RAHUL KUMAR"
              value={stampName}
              onChange={(e) => setStampName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="ex-date" className="block text-xs font-semibold text-slate-700 mb-1">
              Date of Photo (optional)
            </label>
            <input
              id="ex-date"
              type="text"
              placeholder="e.g. 20/12/2026"
              value={stampDate}
              onChange={(e) => setStampDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFitMode('cover')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              fitMode === 'cover' ? 'bg-[#0C1A33] text-white' : 'border border-slate-300 text-slate-700'
            }`}
          >
            Crop to Fill (Best for Photos)
          </button>
          <button
            type="button"
            onClick={() => setFitMode('contain')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              fitMode === 'contain' ? 'bg-[#0C1A33] text-white' : 'border border-slate-300 text-slate-700'
            }`}
          >
            Fit Inside White Box (Best for Signatures)
          </button>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F7F8FA] px-6 py-8 text-center transition-colors hover:border-[#F97316]">
          <Upload className="h-7 w-7 text-[#F97316] mb-2" aria-hidden="true" />
          <p className="text-sm font-bold text-slate-900">
            {sourceFile ? `Replace photo (${sourceFile.name})` : 'Upload Passport Photo or Signature'}
          </p>
          <p className="mt-1 text-xs text-slate-500">JPG, PNG, or WebP · Stays private on your device</p>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setSourceFile(f);
            }}
            className="sr-only"
          />
        </label>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
            {error}
          </div>
        )}
      </div>

      <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center space-y-4">
        <p className="text-sm font-bold text-slate-900">Live Portal-Ready Preview</p>
        <div className="min-h-[240px] flex items-center justify-center rounded-xl border border-slate-200 bg-slate-100 p-4">
          {processing ? (
            <Loader2 className="h-7 w-7 animate-spin text-[#F97316]" aria-hidden="true" />
          ) : resultUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resultUrl}
              alt="Resized exam upload preview"
              className="max-h-72 max-w-full border border-slate-300 bg-white shadow-sm"
            />
          ) : (
            <p className="text-sm text-slate-500">Upload a photo or signature to see the exact resized output.</p>
          )}
        </div>

        {resultUrl && (
          <div className="space-y-3">
            <div className="flex justify-center gap-4 text-xs text-slate-600 tabular-nums">
              <span>{width} × {height} px</span>
              <span>•</span>
              <span className={Number(sizeKb) <= targetKb ? 'font-bold text-emerald-700' : 'font-bold text-amber-700'}>
                {sizeKb} KB / {targetKb} KB max
              </span>
              <span>•</span>
              <span>{usedQuality}% quality</span>
            </div>
            <a
              href={resultUrl}
              download={`${activePreset?.id || 'exam-photo'}-${width}x${height}.jpg`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 py-3 text-sm font-semibold text-white hover:bg-[#EA580C]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download JPEG ({sizeKb} KB)
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
