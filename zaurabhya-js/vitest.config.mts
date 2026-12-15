import { fileURLToPath } from "url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    // The default "forks"/"threads" pools fail on Node 26 with "Cannot read
    // properties of undefined (reading 'config')" before any test runs.
    pool: "vmThreads",
  },
});
