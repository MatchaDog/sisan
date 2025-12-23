import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";
import { pluginSvgr } from "@rsbuild/plugin-svgr";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginReact(),
    pluginSvgr({
      svgrOptions: {
        exportType: "default",
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@components": path.resolve(__dirname, "./src/components/index.ts"),
      "@hooks": path.resolve(__dirname, "./src/hooks/index.ts"),
      "@utils": path.resolve(__dirname, "./src/utils/index.ts"),
      "@ctxs": path.resolve(__dirname, "./src/ctxs/index.ts"),
      "@ui": path.resolve(__dirname, "./src/ui/index.ts"),
      "@lib": path.resolve(__dirname, "./src/lib"),
      "@assets": path.resolve(__dirname, "./src/assets"),
    },
  },
});
