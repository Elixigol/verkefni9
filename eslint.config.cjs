module.exports = [
  {
    ignores: ["node_modules", "dist", ".parcel-cache", "package-lock.json"]
  },
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        fetch: "readonly"
      }
    },
    rules: {
      "no-unused-vars": ["warn"],
      "no-console": "off"
    }
  }
];
