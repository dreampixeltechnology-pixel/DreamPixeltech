'use client';

import { useState, useMemo } from 'react';
import { ArrowLeftRight, Check, Copy, Eraser, FileText } from 'lucide-react';
import { HINDI_SAMPLES, krutiDevToUnicode, unicodeToKrutiDev } from '@/lib/krutidev';

type Direction = 'uni-to-kd' | 'kd-to-uni';

export default function UnicodeKrutiDevTool() {
  const [direction, setDirection] = useState<Direction>('uni-to-kd');
  const [inputText, setInputText] = useState(HINDI_SAMPLES.unicode);
  const [copied, setCopied] = useState(false);

  const outputText = useMemo(() => {
    return direction === 'uni-to-kd' ? unicodeToKrutiDev(inputText) : krutiDevToUnicode(inputText);
  }, [inputText, direction]);

  function swapDirection() {
    const nextDir: Direction = direction === 'uni-to-kd' ? 'kd-to-uni' : 'uni-to-kd';
    setInputText(outputText);
    setDirection(nextDir);
  }

  async function handleCopy() {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-[#0C1A33] px-3 py-1.5 text-xs font-semibold text-white">
            {direction === 'uni-to-kd' ? 'Unicode (Mangal)' : 'KrutiDev 010'}
          </span>
          <button
            type="button"
            onClick={swapDirection}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#0C1A33] hover:bg-slate-100"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            Swap
          </button>
          <span className="rounded-lg bg-orange-50 border border-orange-200 px-3 py-1.5 text-xs font-semibold text-[#EA580C]">
            {direction === 'uni-to-kd' ? 'KrutiDev 010' : 'Unicode (Mangal)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setInputText(direction === 'uni-to-kd' ? HINDI_SAMPLES.unicode : HINDI_SAMPLES.krutidev)
            }
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <FileText className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            Load Sample
          </button>
          <button
            type="button"
            onClick={() => setInputText('')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-red-600"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <label htmlFor="kd-input" className="font-semibold text-slate-800">
              {direction === 'uni-to-kd' ? 'Paste Mangal (Unicode) Text' : 'Paste KrutiDev 010 Text'}
            </label>
            <span className="tabular-nums">{wordCount} words · {inputText.length} chars</span>
          </div>
          <textarea
            id="kd-input"
            rows={10}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              direction === 'uni-to-kd'
                ? 'यहाँ हिंदी (Unicode) टेक्स्ट पेस्ट करें...'
                : 'Paste KrutiDev 010 text here...'
            }
            className="w-full rounded-xl border border-slate-300 bg-white p-4 text-base text-[#0C1A33] leading-relaxed focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <label htmlFor="kd-output" className="font-semibold text-slate-800">
              {direction === 'uni-to-kd' ? 'Converted KrutiDev 010 Output' : 'Converted Mangal (Unicode) Output'}
            </label>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!outputText}
              className="inline-flex items-center gap-1 rounded-md bg-[#F97316] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#EA580C] disabled:opacity-50"
            >
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? 'Copied!' : 'Copy Output'}
            </button>
          </div>
          <textarea
            id="kd-output"
            rows={10}
            readOnly
            value={outputText}
            placeholder="Converted text appears instantly here..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-base text-slate-900 leading-relaxed focus:outline-none"
          />
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Tip: When pasting KrutiDev output into Microsoft Word, PageMaker, or CorelDRAW, change the font to <strong>Kruti Dev 010</strong> to view Hindi glyphs properly.
      </p>
    </div>
  );
}
