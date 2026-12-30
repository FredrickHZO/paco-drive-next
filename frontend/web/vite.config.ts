import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const BACKEND_ORIGIN = "http://localhost:8080";

export default defineConfig({
  // vanilla-extract turns the .css.ts files into static CSS at build time; class names stay readable in development.
  plugins: [react(), vanillaExtractPlugin()],
  server: {
    port: 5173,
    strictPort: true,
    // Same origin for the app and the API: the refresh cookie and the requests need no CORS.
    proxy: {
      "/api": BACKEND_ORIGIN,
    },
  },
});
