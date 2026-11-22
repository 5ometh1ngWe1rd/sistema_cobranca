import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Isto é necessário para que o prisma em desenvolvimento não crie multiplas instancias e quebre.
const globalForPrisma = global as unknown as { prisma?: PrismaClient };
let prismaClient: PrismaClient | undefined;

const getPrismaClient = (): PrismaClient => {
  if (prismaClient) return prismaClient;

  if (globalForPrisma.prisma) {
    prismaClient = globalForPrisma.prisma;
    return prismaClient;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is required for Prisma");
  }

  const adapter = new PrismaPg({ connectionString: databaseUrl });
  prismaClient = new PrismaClient({ adapter });

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prismaClient;
  }

  return prismaClient;
};

const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = getPrismaClient();
    const value = Reflect.get(client, property, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export default prisma;
