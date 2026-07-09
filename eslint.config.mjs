import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "next-env.d.ts",
      "index.html",
      "script.js",
      "styles.css"
    ]
  },
  ...nextVitals,
  ...nextTypescript
];

export default eslintConfig;
