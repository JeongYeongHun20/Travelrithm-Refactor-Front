import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    overrides: [
      {
        files: ["**/*.mjs"], // .mjs 파일에 대해서만
        rules: {
          "@typescript-eslint/no-explicit-any": "off", // any 타입 허용
        },
      },
      {
        files: ["**/*.ts", "**/*.tsx"], // TypeScript 파일에 대해서만
        rules: {
          "@typescript-eslint/no-explicit-any": "off", // any 타입 허용
        },
      },
    ],
  },
];

export default eslintConfig;
