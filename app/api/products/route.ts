import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { DatabaseUnavailableError, dbQuery } from '@/lib/db';
import { paginationSchema, productCategoryEnum } from '@/lib/validation';

interface ProductRow extends RowDataPacket {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  category: string;
  price: string;
  compare_price: string | null;
  currency: string;
  image_url: string | null;
  app_slug: string | null;
  file_format: string | null;
  featured: number;
  sales_count: number;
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
    limit: searchParams.get('limit') ?? 12,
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
    const validCat = productCategoryEnum.safeParse(rawCategory);
    if (!validCat.success) {
      return NextResponse.json({ error: 'Invalid product category filter.' }, { status: 400 });
    }
    conditions.push('category = ?');
    params.push(validCat.data);
  }
  if (search) {
    conditions.push('(title LIKE ? OR short_description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereClause = conditions.join(' AND ');
  try {
    const [items, countRows] = await Promise.all([
      dbQuery<ProductRow[]>(
        `SELECT id, slug, title, short_description, category, price, compare_price, currency,
                image_url, app_slug, file_format, featured, sales_count, created_at
         FROM products WHERE ${whereClause}
         ORDER BY featured DESC, created_at DESC LIMIT ${limit} OFFSET ${offset}`,
        params
      ),
      dbQuery<CountRow[]>(`SELECT COUNT(*) AS total FROM products WHERE ${whereClause}`, params),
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
    return NextResponse.json({ error: 'Unable to load products right now.' }, { status: 500 });
  }
}
