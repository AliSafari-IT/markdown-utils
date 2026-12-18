import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { version } = require("../package.json");

export default defineConfig({
  plugins: [react()],
  // Relative base works on GitHub Pages (/markdown-utils/) and locally.
  base: process.env.VITE_BASE_PATH ?? "./",
  server: { port: 3005 },
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
});
