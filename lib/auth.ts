import crypto from 'node:crypto';
import type { NextAuthOptions } from 'next-auth';
import { getServerSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import type { RowDataPacket } from 'mysql2/promise';
import { dbExecute, dbQuery, isDatabaseConfigured } from '@/lib/db';
import { verifyPassword } from '@/lib/password';
import { loginSchema } from '@/lib/validation';

export type UserRole = 'admin' | 'shopkeeper' | 'client';

interface DbUserRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  is_active: number;
}

interface DbSessionRow extends RowDataPacket {
  session_token: string;
  user_id: number;
  role: UserRole;
}

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const globalForSecret = globalThis as unknown as { __dpNextAuthFallbackSecret?: string };
function resolveAuthSecret(): string {
  if (process.env.NEXTAUTH_SECRET && process.env.NEXTAUTH_SECRET.length >= 16) {
    return process.env.NEXTAUTH_SECRET;
  }
  if (!globalForSecret.__dpNextAuthFallbackSecret) {
    globalForSecret.__dpNextAuthFallbackSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForSecret.__dpNextAuthFallbackSecret;
}

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: UserRole;
      dbSessionToken?: string;
    };
  }
  interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    dbSessionToken?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    uid?: string;
    role?: UserRole;
    dbSessionToken?: string;
    invalidated?: boolean;
  }
}

export const authOptions: NextAuthOptions = {
  secret: resolveAuthSecret(),
  session: {
    strategy: 'jwt',
    maxAge: SESSION_MAX_AGE_SECONDS,
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(rawCredentials) {
        const parsed = loginSchema.safeParse(rawCredentials);
        if (!parsed.success) return null;
        if (!isDatabaseConfigured()) throw new Error('DATABASE_UNAVAILABLE');

        const users = await dbQuery<DbUserRow[]>(
          `SELECT id, name, email, password_hash, role, is_active
           FROM users WHERE email = ? LIMIT 1`,
          [parsed.data.email]
        );
        const user = users[0];
        if (!user || !user.is_active) return null;
        if (!verifyPassword(parsed.data.password, user.password_hash)) return null;

        const sessionToken = crypto.randomBytes(48).toString('hex');
        const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
        await dbExecute(
          `INSERT INTO sessions (session_token, user_id, role, expires_at)
           VALUES (?, ?, ?, ?)`,
          [sessionToken, user.id, user.role, expiresAt]
        );

        return {
          id: String(user.id),
          name: user.name,
          email: user.email,
          role: user.role,
          dbSessionToken: sessionToken,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.uid = user.id;
        token.role = user.role;
        token.dbSessionToken = user.dbSessionToken;
        token.invalidated = false;
        return token;
      }
      if (token.dbSessionToken && isDatabaseConfigured()) {
        try {
          const rows = await dbQuery<DbSessionRow[]>(
            `SELECT session_token, user_id, role FROM sessions
             WHERE session_token = ? AND expires_at > NOW() LIMIT 1`,
            [token.dbSessionToken]
          );
          if (!rows[0]) {
            token.invalidated = true;
          } else {
            token.role = rows[0].role;
            token.invalidated = false;
          }
        } catch {
          // Non-fatal transient DB check failure
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token.invalidated || !token.uid || !token.role) {
        session.user = { id: '', name: '', email: '', role: 'client' };
        return session;
      }
      session.user = {
        id: token.uid,
        name: session.user?.name || '',
        email: session.user?.email || '',
        role: token.role,
        dbSessionToken: token.dbSessionToken,
      };
      return session;
    },
  },
  events: {
    async signOut({ token }) {
      if (token?.dbSessionToken && isDatabaseConfigured()) {
        try {
          await dbExecute('DELETE FROM sessions WHERE session_token = ?', [token.dbSessionToken]);
        } catch {
          // Ignore cleanup error
        }
      }
    },
  },
};

export async function getServerAuthSession() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;
  return session;
}

export async function requireRole(allowedRoles: UserRole[]) {
  const session = await getServerAuthSession();
  if (!session) {
    return { authorized: false as const, status: 401 as const, error: 'Authentication required.' };
  }
  if (!allowedRoles.includes(session.user.role)) {
    return {
      authorized: false as const,
      status: 403 as const,
      error: 'You do not have permission to access this resource.',
    };
  }
  return { authorized: true as const, session };
}
