import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: ["serve-local.cjs", "serve-local.*.log"],
  },
  ...nextVitals,
  ...nextTypescript,
];

export default eslintConfig;
