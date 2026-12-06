import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts"] },
  {
    // Static export serves images as-is (images.unoptimized), and the logos need
    // <picture> art direction for dark mode, so plain <img> is intentional here.
    rules: { "@next/next/no-img-element": "off" },
  },
];

export default config;
