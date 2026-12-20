import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { requireRole } from '@/lib/auth';
import { DatabaseUnavailableError, dbExecute, dbQuery } from '@/lib/db';
import { deleteFromR2 } from '@/lib/storage';
import { isValidSlug } from '@/lib/validation';

interface ProductDetailRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  category: string;
  price: string;
  compare_price: string | null;
  currency: string;
  image_url: string | null;
  app_slug: string | null;
  license_credits: number | null;
  license_duration_days: number | null;
  file_format: string | null;
  featured: number;
  sales_count: number;
  created_at: Date;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid product slug.' }, { status: 400 });
  }
  try {
    const rows = await dbQuery<ProductDetailRow[]>(
      `SELECT id, slug, title, short_description, description, category, price, compare_price,
              currency, image_url, app_slug, license_credits, license_duration_days,
              file_format, featured, sales_count, created_at
       FROM products WHERE slug = ? AND status = 'published' LIMIT 1`,
      [slug]
    );
    if (!rows[0]) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    return NextResponse.json({ product: rows[0] });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to load product details.' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const auth = await requireRole(['admin']);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid product slug.' }, { status: 400 });
  }
  try {
    const rows = await dbQuery<ProductDetailRow[]>(
      'SELECT id, image_url FROM products WHERE slug = ? LIMIT 1',
      [slug]
    );
    if (!rows[0]) {
      return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
    }
    await dbExecute('DELETE FROM products WHERE id = ?', [rows[0].id]);
    const imageCleaned = await deleteFromR2(rows[0].image_url);
    return NextResponse.json({ deleted: true, imageCleaned });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to delete product.' }, { status: 500 });
  }
}
