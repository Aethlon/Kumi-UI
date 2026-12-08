import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import dts from "vite-plugin-dts"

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
]

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({ input: "src/index.css" }),
    dts({
      tsconfigPath: "./tsconfig.lib.json",
      rollupTypes: false,
      insertTypesEntry: true,
      entryRoot: "src",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: "src/lib/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    outDir: "dist",
    sourcemap: true,
    cssCodeSplit: false,
    rollupOptions: {
      external: (id) => external.some((p) => id === p || id.startsWith(`${p}/`)),
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
      },
    },
  },
})
