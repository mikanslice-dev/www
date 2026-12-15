import { defineConfig } from "eslint/config";

import { baseConfig } from "@repo/eslint/base";
import { nextjsConfig } from "@repo/eslint/nextjs";
import { reactConfig } from "@repo/eslint/react";

const config: ReturnType<typeof defineConfig> = defineConfig(
    baseConfig,
    reactConfig,
    nextjsConfig,
);

export default config;