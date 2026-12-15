/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // 許可する type を制限
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "docs", "refactor", "test", "chore"],
    ],
    // 許可するスコープをパッケージ名に制限
    "scope-enum": [
      2,
      "always",
      [
        // apps
        "docs",
        "web",
        // packages
        "math",
        "ui",
        // tooling
        "tooling",
        "eslint",
        "prettier",
        "tailwind",
        "typescript",
        // general
        "deps",
        "release",
      ],
    ],
    // スコープ必須
    "scope-empty": [2, "never"],
  },
};
