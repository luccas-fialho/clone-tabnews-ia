import { defineConfig } from "vitest/config";

// Os testes usam o banco local de verdade, com as mesmas credenciais do
// ambiente de desenvolvimento. O servidor e os workers herdam essas variáveis.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/global-setup.js"],
    testTimeout: 15_000,
    expect: {
      requireAssertions: true,
    },
  },
});
