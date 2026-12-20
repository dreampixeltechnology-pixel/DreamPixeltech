'use client';

export interface CompressImageOptions {
  maxWidth?: number;
  quality?: number;
  maxOutputBytes?: number;
}

export interface CompressedImageResult {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
  mimeType: 'image/webp';
}

const ACCEPTED_INPUT_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_INPUT_BYTES = 15 * 1024 * 1024; // 15 MB raw input ceiling
const DEFAULT_MAX_WIDTH = 1200;
const DEFAULT_QUALITY = 0.8;
const DEFAULT_MAX_OUTPUT_BYTES = 2 * 1024 * 1024; // Matches POST /api/upload 2 MB limit

/**
 * Compresses an uploaded image in the browser to optimized WebP
 * (max 1200px width, ~80% quality) before sending it to POST /api/upload.
 */
export async function compressImageToWebP(
  input: File,
  options: CompressImageOptions = {}
): Promise<CompressedImageResult> {
  if (!ACCEPTED_INPUT_TYPES.has(input.type)) {
    throw new Error('Only JPEG, PNG, and WebP images are supported.');
  }
  if (input.size <= 0 || input.size > MAX_INPUT_BYTES) {
    throw new Error('Image must be non-empty and smaller than 15 MB before compression.');
  }
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('compressImageToWebP must run in a browser environment.');
  }

  const maxWidth = options.maxWidth ?? DEFAULT_MAX_WIDTH;
  const quality = Math.min(Math.max(options.quality ?? DEFAULT_QUALITY, 0.4), 0.95);
  const maxOutputBytes = options.maxOutputBytes ?? DEFAULT_MAX_OUTPUT_BYTES;

  const objectUrl = URL.createObjectURL(input);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode the selected image file.'));
      el.src = objectUrl;
    });

    const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
    const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
    const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable in this browser.');
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => (result ? resolve(result) : reject(new Error('WebP encoding failed.'))),
        'image/webp',
        quality
      );
    });

    if (blob.size > maxOutputBytes) {
      throw new Error(
        `Compressed image (${(blob.size / (1024 * 1024)).toFixed(2)} MB) exceeds the 2 MB upload limit.`
      );
    }

    const baseName = input.name.replace(/\.[^.]+$/, '') || 'upload';
    const webpFile = new File([blob], `${baseName}.webp`, { type: 'image/webp' });

    return {
      file: webpFile,
      originalBytes: input.size,
      compressedBytes: webpFile.size,
      width: targetWidth,
      height: targetHeight,
      mimeType: 'image/webp',
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
