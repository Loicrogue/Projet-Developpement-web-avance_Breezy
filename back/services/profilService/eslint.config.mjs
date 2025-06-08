import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettierConfig from 'eslint-config-prettier';

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], plugins: { js }, extends: ["js/recommended"] },
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], languageOptions: { globals: globals.node } },
  tseslint.configs.recommended,
  prettierConfig,
  {
		rules: {
			"no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",
			"no-undef": "error",
		},
	},
]);
