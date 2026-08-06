import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Ensure SQLite database file is accessible on Vercel serverless environment
if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
  const tmpDbPath = path.join('/tmp', 'dev.db');
  
  // Possible source paths for bundled dev.db on Vercel
  const possiblePaths = [
    path.join(process.cwd(), 'prisma', 'dev.db'),
    path.join(process.cwd(), 'dev.db'),
    path.join(__dirname, '..', 'prisma', 'dev.db'),
  ];

  let sourceDbPath = possiblePaths.find((p) => fs.existsSync(p));

  if (!fs.existsSync(tmpDbPath) && sourceDbPath) {
    try {
      fs.copyFileSync(sourceDbPath, tmpDbPath);
      console.log(`Copied SQLite DB from ${sourceDbPath} to ${tmpDbPath}`);
    } catch (err) {
      console.error('Failed copying SQLite database to /tmp:', err);
    }
  }

  if (fs.existsSync(tmpDbPath)) {
    process.env.DATABASE_URL = `file:${tmpDbPath}`;
  }
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;
