import { PrismaNeon } from '@prisma/adapter-neon';
import { Pool, neonConfig } from '@neondatabase/serverless';
import { PrismaClient } from '@prisma/client';
import ws from 'ws';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Configure WebSocket for Neon (required for serverless environments)
neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

function readEnvValue(filePath: string, key: string): string | undefined {
  if (!existsSync(filePath)) return undefined;

  const lines = readFileSync(filePath, 'utf8').split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const equalIndex = line.indexOf('=');
    if (equalIndex === -1) continue;

    const envKey = line.slice(0, equalIndex).trim();
    if (envKey !== key) continue;

    let value = line.slice(equalIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    return value || undefined;
  }

  return undefined;
}

function getDatabaseUrl(): string {
  const fromProcessEnv = process.env.DATABASE_URL?.trim();
  if (fromProcessEnv) return fromProcessEnv;

  // Fallback for local dev when env injection order is inconsistent.
  const envLocalPath = join(process.cwd(), '.env.local');
  const envPath = join(process.cwd(), '.env');
  const fromFiles =
    readEnvValue(envLocalPath, 'DATABASE_URL') ?? readEnvValue(envPath, 'DATABASE_URL');

  if (fromFiles) {
    process.env.DATABASE_URL = fromFiles;
    return fromFiles;
  }

  throw new Error('DATABASE_URL environment variable is not set');
}

function createPrismaClient() {
  const connectionString = getDatabaseUrl();

  // Create Neon connection pool
  const pool = new Pool({ connectionString });

  // Create Prisma adapter for Neon
  const adapter = new PrismaNeon(pool);

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;