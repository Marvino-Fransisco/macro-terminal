import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { react } from "bokman";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...react({
    root: import.meta.dirname,
    architecture: "strict",
    sonar: "strict",
    style: "strict",
  }),
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
