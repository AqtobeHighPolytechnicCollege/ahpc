import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { compression } from "vite-plugin-compression2";
import { resolve } from "node:path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    viteReact(),
    tailwindcss(),
    compression({ algorithm: "gzip", exclude: [/\.(png|jpe?g|gif|webp|avif|svg|ico)$/] }),
    compression({ algorithm: "brotliCompress", exclude: [/\.(png|jpe?g|gif|webp|avif|svg|ico)$/] }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-router": ["@tanstack/react-router"],
          "vendor-query": ["@tanstack/react-query"],
          "vendor-i18n": ["i18next", "react-i18next"],
          "vendor-mantine": ["@mantine/core", "@mantine/hooks"],
          "vendor-recharts": ["recharts"],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
});
