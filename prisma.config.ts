import "dotenv/config";
import { defineConfig, env } from "@prisma/config";

export default defineConfig({
  migrations: {
    seed: "yarn ts-node --compiler-options {\"module\":\"CommonJS\"} ./prisma/seeds/seeds.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
