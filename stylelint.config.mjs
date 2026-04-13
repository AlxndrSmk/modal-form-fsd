const config = {
  extends: ["stylelint-config-standard"],
  ignoreFiles: [
    "**/node_modules/**",
    ".next/**",
    "out/**",
    "build/**",
    "src/app/globals.css",
  ],
};

export default config;
