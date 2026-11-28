import js from "@eslint/js";
import cypress from "eslint-plugin-cypress";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  cypress.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
]);
