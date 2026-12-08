/*
 * Builds registry.json from the component sources.
 *
 * Run: node scripts/build-registry.mjs
 * Then: npx shadcn build   (emits public/r/*.json)
 *
 * The registry is shadcn-compatible: consumers add
 *   "@kumi": "https://aethlon.github.io/Kumi-UI/r/{name}.json"
 * to components.json → registries, then run
 *   npx shadcn@latest add @kumi/button
 */

import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const UI_DIR = join(ROOT, "src/components/ui")

const HOMEPAGE = "https://aethlon.github.io/Kumi-UI"

/* npm packages a registry item must install, matched by import specifier */
const PACKAGE_DEPS = [
  [/^@base-ui\/react(\/|$)/, "@base-ui/react"],
  [/^class-variance-authority$/, "class-variance-authority"],
  [/^cmdk$/, "cmdk"],
  [/^react-day-picker$/, "react-day-picker"],
  [/^input-otp$/, "input-otp"],
  [/^recharts$/, "recharts"],
  [/^@shadcn\/react(\/|$)/, "@shadcn/react"],
  [/^@phosphor-icons\/react$/, "@phosphor-icons/react"],
  [/^motion(\/|$)/, "motion"],
]

/* local modules that are themselves registry items */
const REGISTRY_DEPS = {
  "@/lib/utils": "utils",
  "@/lib/icons": "icons",
  "@/lib/theme": "theme",
  "@/lib/motion": "motion",
  "@/hooks/use-mobile": "use-mobile",
}

const BASE_ITEMS = [
  {
    name: "utils",
    type: "registry:lib",
    title: "Utils",
    description: "The cn() class-merge helper.",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "src/lib/utils.ts", type: "registry:lib" }],
  },
  {
    name: "icons",
    type: "registry:lib",
    title: "Icons",
    description: "Phosphor icon wrappers used across the library.",
    dependencies: ["@phosphor-icons/react"],
    files: [{ path: "src/lib/icons.tsx", type: "registry:lib" }],
  },
  {
    name: "theme",
    type: "registry:lib",
    title: "Theme",
    description: "ThemeProvider and useTheme. Toggles the .light class.",
    files: [{ path: "src/lib/theme.tsx", type: "registry:lib" }],
  },
  {
    name: "motion",
    type: "registry:lib",
    title: "Motion",
    description: "Eased tween presets for motion/react. No springs.",
    dependencies: ["motion"],
    files: [{ path: "src/lib/motion.ts", type: "registry:lib" }],
  },
  {
    name: "use-mobile",
    type: "registry:hook",
    title: "Use mobile",
    description: "Breakpoint hook used by the sidebar.",
    files: [{ path: "src/hooks/use-mobile.ts", type: "registry:hook" }],
  },
  {
    name: "system02",
    type: "registry:file",
    title: "Kumi tokens",
    description:
      "Token layer, base styles and motion utilities. Import it from your Tailwind entry.",
    files: [
      {
        path: "src/styles/system02.css",
        type: "registry:file",
        target: "~/src/styles/system02.css",
      },
    ],
  },
]

function titleize(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function importsOf(source) {
  return [...source.matchAll(/from\s+"([^"]+)"/g)].map((match) => match[1])
}

function componentItem(file) {
  const slug = file.replace(/\.tsx$/, "")
  const source = readFileSync(join(UI_DIR, file), "utf8")

  const dependencies = new Set()
  const registryDependencies = new Set()

  for (const specifier of importsOf(source)) {
    const packageDep = PACKAGE_DEPS.find(([pattern]) => pattern.test(specifier))
    if (packageDep) {
      dependencies.add(packageDep[1])
      continue
    }
    if (REGISTRY_DEPS[specifier]) {
      registryDependencies.add(REGISTRY_DEPS[specifier])
      continue
    }
    if (specifier.startsWith("@/components/ui/")) {
      registryDependencies.add(specifier.split("/").at(-1))
    }
  }

  const item = {
    name: slug,
    type: "registry:ui",
    title: titleize(slug),
    description: `Kumi ${titleize(slug)} component, built on Base UI.`,
    files: [{ path: `src/components/ui/${file}`, type: "registry:ui" }],
  }
  if (dependencies.size) item.dependencies = [...dependencies].sort()
  if (registryDependencies.size)
    item.registryDependencies = [...registryDependencies].sort()

  return item
}

const componentFiles = readdirSync(UI_DIR)
  .filter((file) => file.endsWith(".tsx"))
  .sort()

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "kumi",
  homepage: HOMEPAGE,
  items: [...BASE_ITEMS, ...componentFiles.map(componentItem)],
}

writeFileSync(
  join(ROOT, "registry.json"),
  `${JSON.stringify(registry, null, 2)}\n`,
)

console.log(
  `registry.json written · ${registry.items.length} items (${componentFiles.length} components)`,
)
