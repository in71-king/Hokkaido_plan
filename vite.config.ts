import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: "/Hokkaido_plan/",
  plugins: [
    {
      name: "source-entry-for-vite",
      transformIndexHtml: {
        order: "pre",
        handler: (html) => html.replace(/<!-- pages-static-entry:start -->[\s\S]*?<!-- pages-static-entry:end -->/, '<script type="module" src="/src/main.tsx"></script>'),
      },
    },
    react(),
  ],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});

