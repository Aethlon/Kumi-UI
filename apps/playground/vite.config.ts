import path from "node:path"

import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

/* Standalone playground config. Run from the repo root:
   vite --config apps/playground/vite.config.ts
   All workspace packages are aliased straight to their TypeScript sources. */
const root = import.meta.dirname

export default defineConfig({
  root,
  publicDir: false,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: /^@kumi\/ui\/(.+)$/,
        replacement: path.resolve(root, "../../packages/ui/src/$1"),
      },
      {
        find: "@kumi/ui",
        replacement: path.resolve(root, "../../packages/ui/src/index.ts"),
      },
      {
        find: "@kumi/utils",
        replacement: path.resolve(root, "../../packages/utils/src/index.ts"),
      },
      {
        find: "@kumi/icons",
        replacement: path.resolve(root, "../../packages/icons/src/index.ts"),
      },
      {
        find: "@kumi/hooks",
        replacement: path.resolve(root, "../../packages/hooks/src/index.ts"),
      },
      { find: "@", replacement: path.resolve(root, "./src") },
    ],
  },
})