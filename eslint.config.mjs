import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const noMocksMessage =
  "Não use mocks nos testes: use o servidor e o banco de verdade (AGENTS.md, seção 5.3).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: {
      js,
    },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.js"],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocksMessage,
          doMock: noMocksMessage,
          importMock: noMocksMessage,
          mockObject: noMocksMessage,
          fn: noMocksMessage,
          spyOn: noMocksMessage,
          stubGlobal: noMocksMessage,
        },
      ],
    },
  },
  eslintConfigPrettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
