import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { requireRole } from '@/lib/auth';
import { DatabaseUnavailableError, dbExecute, dbQuery } from '@/lib/db';
import { inquirySchema, paginationSchema } from '@/lib/validation';

interface InquiryRow extends RowDataPacket {
  id: number;
  reference_code: string;
  name: string;
  email: string;
  phone: string;
  business_name: string | null;
  service_type: string;
  budget_band: string | null;
  message: string;
  status: string;
  created_at: Date;
}

interface CountRow extends RowDataPacket {
  total: number;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Please review the required fields before submitting.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, phone, businessName, serviceType, budgetBand, message } = parsed.data;
  const referenceCode = `DPT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  try {
    await dbExecute(
      `INSERT INTO service_inquiries
         (reference_code, name, email, phone, business_name, service_type, budget_band, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
      [referenceCode, name, email, phone, businessName || null, serviceType, budgetBand || null, message]
    );
    return NextResponse.json(
      { referenceCode, message: 'Inquiry received. Our team will contact you within one business day.' },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to save your inquiry right now.' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const auth = await requireRole(['admin']);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const { searchParams } = new URL(req.url);
  const parsed = paginationSchema.safeParse({
    page: searchParams.get('page') ?? 1,
    limit: searchParams.get('limit') ?? 20,
  });
  const page = parsed.success ? parsed.data.page : 1;
  const limit = parsed.success ? Math.min(parsed.data.limit, 50) : 20;
  const offset = (page - 1) * limit;

  try {
    const [items, countRows] = await Promise.all([
      dbQuery<InquiryRow[]>(
        `SELECT id, reference_code, name, email, phone, business_name, service_type, budget_band, message, status, created_at
         FROM service_inquiries ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`
      ),
      dbQuery<CountRow[]>('SELECT COUNT(*) AS total FROM service_inquiries'),
    ]);
    return NextResponse.json({
      items,
      pagination: { page, limit, total: Number(countRows[0]?.total ?? 0) },
    });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to load inquiries.' }, { status: 500 });
  }
}
