import mysql, { Pool, PoolConnection, PoolOptions, RowDataPacket, ResultSetHeader } from 'mysql2/promise';

export class DatabaseUnavailableError extends Error {
  public readonly statusCode = 503;
  public readonly code: string;

  constructor(message: string, code = 'DB_UNAVAILABLE') {
    super(message);
    this.name = 'DatabaseUnavailableError';
    this.code = code;
  }
}

interface GlobalWithMysqlPool {
  __dreamPixelMysqlPool?: Pool;
}

const globalForMysql = globalThis as unknown as GlobalWithMysqlPool;

function buildPoolOptions(): PoolOptions | null {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const sslEnabled = process.env.DB_SSL === 'true';

  if (databaseUrl && databaseUrl.startsWith('mysql://')) {
    try {
      const parsed = new URL(databaseUrl);
      const user = decodeURIComponent(parsed.username);
      const password = decodeURIComponent(parsed.password);
      const host = parsed.hostname;
      const port = parsed.port ? Number(parsed.port) : 3306;
      const database = parsed.pathname.replace(/^\//, '');

      if (!host || !user || !database || user === 'YOUR_DB_USER') {
        return null;
      }

      return {
        host,
        port: Number.isFinite(port) && port > 0 ? port : 3306,
        user,
        password,
        database,
        waitForConnections: true,
        connectionLimit: 10,
        maxIdle: 5,
        idleTimeout: 60_000,
        queueLimit: 25,
        connectTimeout: 8_000,
        enableKeepAlive: true,
        keepAliveInitialDelay: 10_000,
        timezone: '+05:30',
        decimalNumbers: false,
        ssl: sslEnabled ? { rejectUnauthorized: true } : undefined,
      };
    } catch {
      return null;
    }
  }

  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const database = process.env.DB_NAME?.trim();
  const password = process.env.DB_PASS ?? '';
  const port = Number(process.env.DB_PORT || '3306');

  if (!host || !user || !database || user === 'YOUR_DB_USER') {
    return null;
  }

  return {
    host,
    port: Number.isFinite(port) && port > 0 ? port : 3306,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60_000,
    queueLimit: 25,
    connectTimeout: 8_000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10_000,
    timezone: '+05:30',
    decimalNumbers: false,
    ssl: sslEnabled ? { rejectUnauthorized: true } : undefined,
  };
}

export function isDatabaseConfigured(): boolean {
  return buildPoolOptions() !== null;
}

export function getDbPool(): Pool {
  const options = buildPoolOptions();
  if (!options) {
    throw new DatabaseUnavailableError(
      'MySQL database is not connected yet. Configure DATABASE_URL or DB_HOST, DB_PORT, DB_NAME, DB_USER, and DB_PASS on the server.',
      'DB_NOT_CONFIGURED'
    );
  }

  if (!globalForMysql.__dreamPixelMysqlPool) {
    globalForMysql.__dreamPixelMysqlPool = mysql.createPool(options);
  }

  return globalForMysql.__dreamPixelMysqlPool;
}

export async function dbQuery<T extends RowDataPacket[]>(
  sql: string,
  params: ReadonlyArray<string | number | boolean | null | Date> = []
): Promise<T> {
  const pool = getDbPool();
  try {
    const [rows] = await pool.execute<T>(sql, [...params]);
    return rows;
  } catch (err) {
    console.error('[mysql] query failed:', {
      code: (err as { code?: string })?.code ?? 'UNKNOWN',
      errno: (err as { errno?: number })?.errno,
    });
    throw new DatabaseUnavailableError(
      'Unable to reach the MySQL database right now. Verify your Hostinger database connection and imported schema.',
      'DB_QUERY_FAILED'
    );
  }
}

export async function dbExecute(
  sql: string,
  params: ReadonlyArray<string | number | boolean | null | Date> = []
): Promise<ResultSetHeader> {
  const pool = getDbPool();
  try {
    const [result] = await pool.execute<ResultSetHeader>(sql, [...params]);
    return result;
  } catch (err) {
    const dbCode = (err as { code?: string })?.code;
    if (dbCode === 'ER_DUP_ENTRY') {
      throw err;
    }
    console.error('[mysql] execute failed:', {
      code: dbCode ?? 'UNKNOWN',
      errno: (err as { errno?: number })?.errno,
    });
    throw new DatabaseUnavailableError(
      'Unable to write to the MySQL database right now. Please try again once the database connection is active.',
      'DB_WRITE_FAILED'
    );
  }
}

export async function withTransaction<T>(
  fn: (connection: PoolConnection) => Promise<T>
): Promise<T> {
  const pool = getDbPool();
  let connection: PoolConnection;
  try {
    connection = await pool.getConnection();
  } catch (err) {
    console.error('[mysql] getConnection failed:', {
      code: (err as { code?: string })?.code ?? 'UNKNOWN',
    });
    throw new DatabaseUnavailableError(
      'Unable to connect to MySQL to complete this transaction.',
      'DB_CONNECTION_FAILED'
    );
  }

  try {
    await connection.beginTransaction();
    const result = await fn(connection);
    await connection.commit();
    return result;
  } catch (err) {
    try {
      await connection.rollback();
    } catch (rollbackErr) {
      console.error('[mysql] rollback failed:', {
        code: (rollbackErr as { code?: string })?.code ?? 'UNKNOWN',
      });
    }
    throw err;
  } finally {
    connection.release();
  }
}
