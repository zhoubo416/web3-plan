import type { PrismaClient } from "@prisma/client"; // 导入类型
import pkg from "@prisma/client";
const { PrismaClient: PrismaClientValue } = pkg; // 导入值并重命名
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

declare global {
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

const connectionString = process.env.POSTGRES_PRISMA_URL;
const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});
const adapter = new PrismaPg(pool);

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClientValue({
    adapter,
    log: ['query', 'info', 'warn', 'error'],
  });
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClientValue({
      adapter,
      log: ['query', 'info', 'warn', 'error'],
    });
  }
  prisma = global.prisma;
}

export { prisma };
