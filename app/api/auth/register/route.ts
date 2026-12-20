import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { DatabaseUnavailableError, dbExecute, dbQuery } from '@/lib/db';
import { hashPassword } from '@/lib/password';
import { registerSchema } from '@/lib/validation';

interface ExistingUserRow extends RowDataPacket {
  id: number;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, phone, password, accountType } = parsed.data;
  try {
    const existing = await dbQuery<ExistingUserRow[]>(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    if (existing.length > 0) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(password);
    const safeRole = accountType === 'shopkeeper' ? 'shopkeeper' : 'client';
    const result = await dbExecute(
      `INSERT INTO users (name, email, phone, password_hash, role, vendor_approved, is_active)
       VALUES (?, ?, ?, ?, ?, 0, 1)`,
      [name, email, phone || null, passwordHash, safeRole]
    );

    return NextResponse.json(
      {
        id: result.insertId,
        email,
        role: safeRole,
        message:
          safeRole === 'shopkeeper'
            ? 'Vendor account created and pending admin approval. You can sign in now.'
            : 'Account created successfully. You can sign in now.',
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    if ((err as { code?: string })?.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Could not create your account right now.' }, { status: 500 });
  }
}
