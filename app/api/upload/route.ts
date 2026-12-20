import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_UPLOAD_BYTES,
  StorageUnavailableError,
  StorageValidationError,
  uploadImageToR2,
  type R2ImageFolder,
} from '@/lib/storage';

const ALLOWED_FOLDERS = new Set<R2ImageFolder>(['blog', 'shop', 'vendors']);

export async function POST(req: NextRequest) {
  // Strictly restrict dynamic image uploads to authenticated admin or shopkeeper roles.
  const auth = await requireRole(['admin', 'shopkeeper']);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: 'Expected multipart/form-data with an image file.' },
      { status: 400 }
    );
  }

  const file = formData.get('file');
  const requestedFolder = String(formData.get('folder') || 'vendors').trim().toLowerCase();

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: 'Missing required image file field ("file").' },
      { status: 400 }
    );
  }

  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: 'Invalid file type. Only image/webp, image/jpeg, and image/png are accepted.' },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_IMAGE_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: 'File must be larger than 0 bytes and no more than 2 MB.' },
      { status: 413 }
    );
  }

  // Shopkeepers are confined strictly to vendors/; admins may upload to blog/, shop/, or vendors/.
  let targetFolder: R2ImageFolder = 'vendors';
  if (auth.session.user.role === 'admin') {
    if (!ALLOWED_FOLDERS.has(requestedFolder as R2ImageFolder)) {
      return NextResponse.json(
        { error: 'Invalid upload folder. Allowed folders: blog, shop, vendors.' },
        { status: 400 }
      );
    }
    targetFolder = requestedFolder as R2ImageFolder;
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadImageToR2({
      buffer,
      contentType: file.type,
      folder: targetFolder,
    });

    return NextResponse.json(
      {
        url: uploaded.publicUrl,
        folder: targetFolder,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof StorageValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    if (err instanceof StorageUnavailableError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error('[api/upload] R2 upload failed');
    return NextResponse.json(
      { error: 'Failed to upload image to cloud storage. Please try again.' },
      { status: 500 }
    );
  }
}
