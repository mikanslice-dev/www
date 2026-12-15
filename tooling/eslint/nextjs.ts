import nextPlugin from "@next/eslint-plugin-next";
import { type Linter } from "eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export const nextjsConfig = defineConfig(
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: ["**/*.ts", "**/*.tsx"],
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...(nextPlugin.configs.recommended.rules as Linter.RulesRecord),
      ...(nextPlugin.configs["core-web-vitals"].rules as Linter.RulesRecord),
      "@next/next/no-duplicate-head": "off",
    },
  },
);
