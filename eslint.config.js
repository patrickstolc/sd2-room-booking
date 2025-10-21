import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import tseslint from "typescript-eslint";
import { globalIgnores, defineConfig } from "eslint/config";
import { plugin as skillIssue } from "./eslint-rules/skill-issue.js";
import { plugin as noHooksInUi } from "./eslint-rules/no-hooks-in-ui.js";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    plugins: {
      react,
      "skill-issue": skillIssue,
      "no-hooks-in-ui": noHooksInUi,
    },
    rules: {
      "skill-issue/skill-issue": "error",
      "no-unused-vars": "off",
      "no-hooks-in-ui/no-hooks-in-ui": "error",
      "react/function-component-definition": [
        "warn",
        { namedComponents: "arrow-function" },
      ],
    },
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
]);
