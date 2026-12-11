import path from "path"
import { existsSync } from "node:fs"
import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"

const root = import.meta.dirname

// The docs app is the current host for the `@/` alias; fall back to the legacy
// root `src/` while the migration is still in flight.
const docsSrc = path.resolve(root, "apps/docs/src")
const appSrc = existsSync(docsSrc) ? docsSrc : path.resolve(root, "./src")

const packages = (sub: string) => path.resolve(root, "packages", sub)
const legacy = (sub: string) => path.resolve(root, "src", sub)

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Order matters: the narrower aliases must come before `@`, whose string
    // alias matches any import beginning with "@".
    alias: [
      { find: /^@kumi\/ui\/(.+)$/, replacement: packages("ui/src/$1") },
      { find: "@kumi/ui", replacement: packages("ui/src/index.ts") },
      { find: "@kumi/utils", replacement: packages("utils/src/index.ts") },
      { find: "@kumi/hooks", replacement: packages("hooks/src/index.ts") },
      { find: "@kumi/icons", replacement: packages("icons/src/index.ts") },
      // Legacy bridge files still consumed by the flat `tests/*.tsx` suites.
      { find: "@/components/ui", replacement: legacy("components/ui") },
      { find: "@/lib", replacement: legacy("lib") },
      { find: "@", replacement: appSrc },
    ],
  },
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./tests/setup.ts"],
    include: [
      "tests/**/*.test.tsx",
      "packages/ui/src/**/*.test.tsx",
      "packages/icons/src/**/*.test.tsx",
    ],
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.kumi-registry/**",
      "apps/docs/**",
    ],
    css: false,
    // The architecture guard walks the whole packages/ui tree from disk; on
    // cold / slow filesystems that legitimately exceeds Vitest's 5s default.
    testTimeout: 30_000,
    // 298 co-located smoke files: a fresh jsdom per file costs more than the
    // tests themselves. Reuse the environment per worker; the smoke tests are
    // render-only and add no global state.
    isolate: false,
    maxWorkers: "50%",
  },
})
