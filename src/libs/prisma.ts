import { PrismaClient } from '../generated/prisma';

const global_for_prisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  global_for_prisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  global_for_prisma.prisma = prisma;
}