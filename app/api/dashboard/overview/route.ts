import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { requireRole, type UserRole } from '@/lib/auth';
import { DatabaseUnavailableError, dbQuery } from '@/lib/db';

interface CountRow extends RowDataPacket {
  total: number;
}

export async function GET(req: NextRequest) {
  const scope = new URL(req.url).searchParams.get('scope') || 'client';
  const allowedRoles: UserRole[] =
    scope === 'admin'
      ? ['admin']
      : scope === 'vendor'
      ? ['shopkeeper', 'admin']
      : ['client', 'shopkeeper', 'admin'];

  const auth = await requireRole(allowedRoles);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    if (scope === 'admin') {
      const [products, orders, licenses, blogs, inquiries, pendingVendors] = await Promise.all([
        dbQuery<CountRow[]>('SELECT COUNT(*) AS total FROM products'),
        dbQuery<CountRow[]>('SELECT COUNT(*) AS total FROM orders'),
        dbQuery<CountRow[]>("SELECT COUNT(*) AS total FROM licenses WHERE status = 'active'"),
        dbQuery<CountRow[]>('SELECT COUNT(*) AS total FROM blogs'),
        dbQuery<CountRow[]>("SELECT COUNT(*) AS total FROM service_inquiries WHERE status = 'new'"),
        dbQuery<CountRow[]>("SELECT COUNT(*) AS total FROM users WHERE role = 'shopkeeper' AND vendor_approved = 0"),
      ]);
      return NextResponse.json({
        scope: 'admin',
        user: { name: auth.session.user.name, role: auth.session.user.role },
        stats: {
          products: Number(products[0]?.total ?? 0),
          orders: Number(orders[0]?.total ?? 0),
          activeLicenses: Number(licenses[0]?.total ?? 0),
          blogs: Number(blogs[0]?.total ?? 0),
          newInquiries: Number(inquiries[0]?.total ?? 0),
          pendingVendors: Number(pendingVendors[0]?.total ?? 0),
        },
      });
    }

    if (scope === 'vendor') {
      const userId = Number(auth.session.user.id);
      const [products, pending] = await Promise.all([
        dbQuery<CountRow[]>('SELECT COUNT(*) AS total FROM products WHERE vendor_id = ?', [userId]),
        dbQuery<CountRow[]>("SELECT COUNT(*) AS total FROM products WHERE vendor_id = ? AND status = 'pending_review'", [userId]),
      ]);
      return NextResponse.json({
        scope: 'vendor',
        user: { name: auth.session.user.name, role: auth.session.user.role },
        stats: {
          listedProducts: Number(products[0]?.total ?? 0),
          pendingReview: Number(pending[0]?.total ?? 0),
        },
      });
    }

    const userId = Number(auth.session.user.id);
    const [paidOrders, activeLicenses, inquiries] = await Promise.all([
      dbQuery<CountRow[]>("SELECT COUNT(*) AS total FROM orders WHERE user_id = ? AND status = 'paid'", [userId]),
      dbQuery<CountRow[]>("SELECT COUNT(*) AS total FROM licenses WHERE user_id = ? AND status = 'active'", [userId]),
      dbQuery<CountRow[]>('SELECT COUNT(*) AS total FROM service_inquiries WHERE email = ?', [auth.session.user.email]),
    ]);
    return NextResponse.json({
      scope: 'client',
      user: { name: auth.session.user.name, role: auth.session.user.role },
      stats: {
        downloads: Number(paidOrders[0]?.total ?? 0),
        activeLicenses: Number(activeLicenses[0]?.total ?? 0),
        serviceInquiries: Number(inquiries[0]?.total ?? 0),
      },
    });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    return NextResponse.json({ error: 'Unable to load dashboard summary.' }, { status: 500 });
  }
}
