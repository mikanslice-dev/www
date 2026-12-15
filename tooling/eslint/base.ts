import { fixupConfigRules } from "@eslint/compat";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import-x";
import perfectionist from "eslint-plugin-perfectionist";
import securityPlugin from "eslint-plugin-security";
import turboPlugin from "eslint-plugin-turbo";
import unicornPlugin from "eslint-plugin-unicorn";
import unusedImports from "eslint-plugin-unused-imports";
import { includeIgnoreFile } from "eslint/config";
import { defineConfig } from "eslint/config";
import path from "node:path";
import tseslint from "typescript-eslint";

export const baseConfig = defineConfig(
  includeIgnoreFile(path.join(import.meta.dirname, "../../.gitignore")),
  {
    ignores: [
      "dist/**",
      "**/*.config.*",
      "**/*.d.ts",
      ".cache/**",
      ".next/**",
      "out/**",
      "build/**",
      "coverage/**",
      "postcss-config.js",
    ],
  },
  {
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    plugins: {
      import: importPlugin,
      turbo: turboPlugin,
      "unused-imports": unusedImports,
    },
    rules: {
      // TypeScript
      "@typescript-eslint/array-type": "off",

      "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { fixStyle: "inline-type-imports", prefer: "type-imports" },
      ],
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-unnecessary-condition": [
        "error",
        { allowConstantLoopConditions: true },
      ],
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/require-await": "off",
      // Code style
      "func-style": ["error", "declaration", { allowArrowFunctions: false }],

      // Import
      "import/consistent-type-specifier-style": ["error", "prefer-inline"],
      "prefer-arrow-callback": ["error", { allowNamedFunctions: false }],

      "prefer-template": "error",

      // Turbo
      "turbo/no-undeclared-env-vars": "warn",
      // Unused imports (replaces @typescript-eslint/no-unused-vars)
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          args: "after-used",
          argsIgnorePattern: "^_",
          vars: "all",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },
  // Unicorn
  {
    extends: [unicornPlugin.configs.recommended],
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    rules: {
      "unicorn/prevent-abbreviations": "off",
    },
  },
  // Perfectionist
  {
    extends: [perfectionist.configs["recommended-natural"]],
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
    rules: {
      "perfectionist/sort-imports": [
        "error",
        {
          customGroups: [
            {
              elementNamePattern: [
                "^react$",
                "^react/.+",
                "^react-native$",
                "^react-native/.+",
              ],
              groupName: "react",
              modifiers: ["value"],
              selector: "external",
            },
            {
              elementNamePattern: ["^next$", "^next/.+"],
              groupName: "next",
              modifiers: ["value"],
              selector: "external",
            },
          ],
          groups: [
            "type-import",
            { newlinesBetween: 1 },
            "react",
            "next",
            ["value-builtin", "value-external"],
            { newlinesBetween: 1 },
            "value-internal",
            { newlinesBetween: 1 },
            ["value-parent", "value-sibling", "value-index"],
            ["side-effect-style", "side-effect", "style"],
            "unknown",
          ],
          internalPattern: ["^@repo(/.+)?$", "^~/.+"],
          newlinesBetween: 1,
          order: "asc",
          sortSideEffects: true,
          type: "natural",
        },
      ],
    },
  },
  // Security
  {
    extends: fixupConfigRules([securityPlugin.configs.recommended]),
    files: ["**/*.js", "**/*.ts", "**/*.tsx"],
  },
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        // Resolve TS config relative to where ESLint is executed (each package runs `eslint .`).
        tsconfigRootDir: process.cwd(),
      },
    },
    linterOptions: { reportUnusedDisableDirectives: true },
  },
  eslintConfigPrettier,
);
