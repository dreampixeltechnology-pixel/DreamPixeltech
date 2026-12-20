import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { DatabaseUnavailableError, dbQuery } from '@/lib/db';
import { blogCategoryEnum, paginationSchema } from '@/lib/validation';

interface BlogRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  thumbnail_url: string | null;
  meta_title: string;
  meta_description: string;
  read_time_minutes: number;
  published_at: Date | null;
  created_at: Date;
}

interface CountRow extends RowDataPacket {
  total: number;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawCategory = searchParams.get('category');
  const parsedPage = paginationSchema.safeParse({
    page: searchParams.get('page') ?? 1,
    limit: searchParams.get('limit') ?? 9,
    search: searchParams.get('search') ?? undefined,
  });
  if (!parsedPage.success) {
    return NextResponse.json({ error: 'Invalid pagination parameters.' }, { status: 400 });
  }

  const { page, limit, search } = parsedPage.data;
  const offset = (page - 1) * limit;
  const conditions: string[] = ["status = 'published'"];
  const params: Array<string | number> = [];

  if (rawCategory && rawCategory !== 'all') {
    const validCat = blogCategoryEnum.safeParse(rawCategory);
    if (!validCat.success) {
      return NextResponse.json({ error: 'Invalid blog category filter.' }, { status: 400 });
    }
    conditions.push('category = ?');
    params.push(validCat.data);
  }
  if (search) {
    conditions.push('(title LIKE ? OR excerpt LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereClause = conditions.join(' AND ');
  try {
    const [items, countRows] = await Promise.all([
      dbQuery<BlogRow[]>(
        `SELECT id, slug, title, excerpt, category, thumbnail_url, meta_title, meta_description,
                read_time_minutes, published_at, created_at
         FROM blogs WHERE ${whereClause}
         ORDER BY COALESCE(published_at, created_at) DESC LIMIT ${limit} OFFSET ${offset}`,
        params
      ),
      dbQuery<CountRow[]>(`SELECT COUNT(*) AS total FROM blogs WHERE ${whereClause}`, params),
    ]);
    return NextResponse.json({
      items,
      pagination: {
        page,
        limit,
        total: Number(countRows[0]?.total ?? 0),
        totalPages: Math.max(1, Math.ceil(Number(countRows[0]?.total ?? 0) / limit)),
      },
    });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to load blog articles right now.' }, { status: 500 });
  }
}
