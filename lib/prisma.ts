// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

// Ensure TypeScript knows about our global variable
declare global {
  var prisma: PrismaClient | undefined;
}

// Use existing client if available (for hot reload), otherwise create new
export const prisma =
  global.prisma ||
  new PrismaClient({
    log: ["query"], // optional: helpful for debugging
  });

// Assign to global only in dev to prevent multiple instances
if (process.env.NODE_ENV !== "production") global.prisma = prisma;
