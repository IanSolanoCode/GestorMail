import { defineConfig } from "vite";

// Configuración básica de Vite para Tauri v2 (puerto fijo 1420 y sin ocultar errores de Rust)
export default defineConfig({
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    watch: {
      // Evita que Vite observe cambios dentro de src-tauri
      ignored: ["**/src-tauri/**"],
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
