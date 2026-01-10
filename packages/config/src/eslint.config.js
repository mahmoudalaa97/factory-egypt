const { FlatCompat } = require("@eslint/eslintrc");
const js = new FlatCompat();

module.exports = {
  extends: [
    ...js.config({
      env: { node: true },
      globals: { globalThis: false },
    }),
    "next/core-web-vitals",
  ],
  rules: {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
  },
};
