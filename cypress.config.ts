import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    defaultBrowser: "chrome",
    supportFile: "cypress/support/e2e.ts",
  },
});
