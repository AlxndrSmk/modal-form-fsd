const config = {
  extends: ["stylelint-config-standard"],
  ignoreFiles: ["**/node_modules/**", ".next/**", "out/**", "build/**"],
  rules: {
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "tailwind",
          "apply",
          "layer",
          "theme",
          "custom-variant",
        ],
      },
    ],
    "import-notation": null,
    "lightness-notation": null,
    "hue-degree-notation": null,
  },
};

export default config;
