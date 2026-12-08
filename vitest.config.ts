import { defineConfig } from "vitest/config"
import path from "node:path"

// Configuração própria dos testes (sem os plugins do Figma Make do vite.config.ts)
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
})
