import { defineConfig } from "eslint/config";

import { baseConfig } from "@repo/eslint/base";
import { reactConfig } from "@repo/eslint/react";

export default defineConfig(baseConfig, reactConfig);
