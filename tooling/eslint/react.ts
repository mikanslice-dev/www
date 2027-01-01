import eslintReact from "@eslint-react/eslint-plugin";
import { type Linter } from "eslint";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import { defineConfig } from "eslint/config";
import globals from "globals";

export const reactConfig = defineConfig(
  {
    files: ["**/*.ts", "**/*.tsx"],
    ...eslintReact.configs["recommended-typescript"],
    languageOptions: {
      ...(eslintReact.configs["recommended-typescript"]
        .languageOptions as Linter.LanguageOptions),
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
    },
    rules: {
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
    },
    settings: { react: { version: "detect" } },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    ...reactHooksPlugin.configs.flat.recommended,
  },
);
