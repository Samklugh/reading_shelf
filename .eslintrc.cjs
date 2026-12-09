module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  extends: "eslint:recommended",
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  overrides: [
    { files: ["server.mjs", "tests/*.mjs", "*.cjs"], env: { node: true } },
  ],
};
