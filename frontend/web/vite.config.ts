import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const BACKEND_ORIGIN = "http://localhost:8080";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // Same origin for the app and the API: the refresh cookie and the requests need no CORS.
    proxy: {
      "/api": BACKEND_ORIGIN,
    },
  },
  css: {
    modules: {
      // Readable class names while developing, short hashed ones in production.
      generateScopedName: command === "serve" ? "[name]_[local]" : "[hash:base64:6]",
    },
  },
}));
