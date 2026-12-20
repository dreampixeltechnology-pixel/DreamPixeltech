import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { requireRole } from '@/lib/auth';
import { DatabaseUnavailableError, dbExecute, dbQuery } from '@/lib/db';
import { deleteFromR2 } from '@/lib/storage';
import { isValidSlug } from '@/lib/validation';

interface BlogDetailRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  thumbnail_url: string | null;
  meta_title: string;
  meta_description: string;
  read_time_minutes: number;
  published_at: Date | null;
  created_at: Date;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid article slug.' }, { status: 400 });
  }
  try {
    const rows = await dbQuery<BlogDetailRow[]>(
      `SELECT id, slug, title, excerpt, content, category, thumbnail_url, meta_title,
              meta_description, read_time_minutes, published_at, created_at
       FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1`,
      [slug]
    );
    if (!rows[0]) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }
    return NextResponse.json({ post: rows[0] });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to load article.' }, { status: 500 });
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
    return NextResponse.json({ error: 'Invalid article slug.' }, { status: 400 });
  }
  try {
    const rows = await dbQuery<BlogDetailRow[]>(
      'SELECT id, thumbnail_url FROM blogs WHERE slug = ? LIMIT 1',
      [slug]
    );
    if (!rows[0]) {
      return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
    }
    await dbExecute('DELETE FROM blogs WHERE id = ?', [rows[0].id]);
    const thumbnailCleaned = await deleteFromR2(rows[0].thumbnail_url);
    return NextResponse.json({ deleted: true, thumbnailCleaned });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to delete article.' }, { status: 500 });
  }
}
