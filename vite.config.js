import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    process.env.ANALYZE &&
      visualizer({ open: true, filename: "stats.html", gzipSize: true }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        // A group also captures its modules' dependencies, so the group that
        // claims a shared module first wins. react-vendor has the top priority
        // so react stays out of the lazy editor chunk: with manualChunks the
        // editor group claimed react through @tiptap/react, and the entry then
        // downloaded the whole tiptap chunk on every visit.
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 3,
            },
            { name: "motion", test: /node_modules[\\/]motion/, priority: 2 },
            { name: "editor", test: /@tiptap|prosemirror/, priority: 1 },
            { name: "gl", test: /node_modules[\\/]ogl[\\/]/, priority: 1 },
          ],
        },
      },
    },
  },
});
