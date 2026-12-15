import * as packageJson from "prettier-plugin-packagejson";
import * as tailwindcss from "prettier-plugin-tailwindcss";

/** @type {import("prettier").Plugin[]} */
const plugins = [packageJson, tailwindcss];

/** @type {import("prettier").Config & import("prettier-plugin-tailwindcss").PluginOptions} */
const config = {
  overrides: [
    {
      files: "*.json.hbs",
      options: {
        parser: "json",
      },
    },
    {
      files: "*.ts.hbs",
      options: {
        parser: "babel",
      },
    },
  ],
  plugins,
  tailwindFunctions: ["cn", "cva"],
};

export default config;
