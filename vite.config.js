import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    hmr: false, // disable hot reload
    // proxy: {
    //   '/api': {
    //     target: 'http://127.0.0.1:5000', // Flask backend
    //     changeOrigin: true
    //   }
    // }
  },
});
