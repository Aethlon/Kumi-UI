import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import mdx from "@mdx-js/rollup"

/* Docs app — standalone Vite config.
 *
 * `root` is this file's directory (the ESM `import.meta.dirname`, what
 * `__dirname` used to be), so `index.html`, `public/` and `src/` all resolve
 * inside apps/docs. Build output and the shared `public/` directory stay at
 * the repo root, so `bun run build` keeps writing `dist/` where the deploy
 * expects it.
 */
const appDir = import.meta.dirname
const repoRoot = path.resolve(appDir, "../..")

/* Workspace aliases: same mapping as tsconfig.app.json, so imports resolve
   identically in the editor, in tsc and in Vite. */
export const kumiAliases = [
  {
    find: /^@kumi\/ui\/(.+)$/,
    replacement: path.resolve(repoRoot, "packages/ui/src/$1"),
  },
  { find: "@kumi/ui", replacement: path.resolve(repoRoot, "packages/ui/src/index.ts") },
  { find: "@kumi/utils", replacement: path.resolve(repoRoot, "packages/utils/src/index.ts") },
  { find: "@kumi/hooks", replacement: path.resolve(repoRoot, "packages/hooks/src/index.ts") },
  { find: "@kumi/icons", replacement: path.resolve(repoRoot, "packages/icons/src/index.ts") },
  { find: "@kumi/tokens", replacement: path.resolve(repoRoot, "packages/tokens") },
]

export default defineConfig({
  root: appDir,
  publicDir: path.resolve(repoRoot, "public"),
  build: {
    outDir: path.resolve(repoRoot, "dist"),
    emptyOutDir: true,
  },
  plugins: [mdx({ jsxImportSource: "react" }), react(), tailwindcss()],
  resolve: {
    alias: [{ find: "@", replacement: path.resolve(appDir, "src") }, ...kumiAliases],
  },
})
