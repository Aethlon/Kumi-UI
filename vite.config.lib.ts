import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import dts from "vite-plugin-dts"

const root = import.meta.dirname

/* npm packages stay external; workspace packages (@kumi/*) are bundled so the
   published package is self-contained. */
const external = [
  "react",
  "react-dom",
  "react/jsx-runtime",
  "motion",
  "motion/react",
  "@shadcn/react",
  "@phosphor-icons/react",
  "@base-ui/react",
  "clsx",
  "tailwind-merge",
  "class-variance-authority",
  // recharts' react-redux → use-sync-external-store CJS shim calls
  // require("react"), which throws in an ESM environment when bundled.
  "recharts",
]

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      tsconfigPath: "./tsconfig.lib.json",
      rollupTypes: true,
      insertTypesEntry: true,
      entryRoot: ".",
    }),
  ],
  resolve: {
    alias: [
      { find: /^@\//, replacement: path.resolve(root, "./src/") },
      {
        find: /^@kumi\/ui\/(.+)$/,
        replacement: path.resolve(root, "./packages/ui/src/$1"),
      },
      { find: "@kumi/ui", replacement: path.resolve(root, "./packages/ui/src/index.ts") },
      { find: "@kumi/utils", replacement: path.resolve(root, "./packages/utils/src/index.ts") },
      { find: "@kumi/hooks", replacement: path.resolve(root, "./packages/hooks/src/index.ts") },
      { find: "@kumi/icons", replacement: path.resolve(root, "./packages/icons/src/index.ts") },
    ],
  },
  publicDir: false,
  build: {
    lib: {
      entry: path.resolve(root, "./tooling/lib-entry.ts"),
      formats: ["es"],
      fileName: "index",
    },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
    cssCodeSplit: false,
    rollupOptions: {
      external: (id) => external.some((pkg) => id === pkg || id.startsWith(`${pkg}/`)),
      output: { assetFileNames: "index.[ext]" },
    },
  },
})
