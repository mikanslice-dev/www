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
        "web",
        // packages
        // tooling
        "tooling",
        "eslint",
        "prettier",
        "tailwind",
        "typescript",
        // infra
        "docker",
        "ci",
        // general
        "deps",
        "release",
      ],
    ],
    // スコープ必須
    "scope-empty": [2, "never"],
  },
};
