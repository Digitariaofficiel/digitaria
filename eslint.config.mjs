import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Export statique (GitHub Pages) : images non optimisées, <img> + motion.img assumés
      "@next/next/no-img-element": "off",
    },
  },
  { ignores: [".next/**", "out/**", "legacy/**", "next-env.d.ts"] },
];

export default config;
