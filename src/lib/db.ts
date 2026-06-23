import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Check if PostgreSQL database URL is configured
export const isMockMode = !process.env.DATABASE_URL;

let prismaInstance: PrismaClient | null = null;

if (!isMockMode) {
  try {
    prismaInstance = globalForPrisma.prisma ?? new PrismaClient();
    if (process.env.NODE_ENV !== 'production') {
      globalForPrisma.prisma = prismaInstance;
    }
  } catch (error) {
    console.error('Failed to initialize Prisma Client, defaulting to simulation mode:', error);
  }
}

export const prisma = prismaInstance;
