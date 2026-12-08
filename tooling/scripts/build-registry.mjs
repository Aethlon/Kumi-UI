/*
 * Builds registry.json from the component sources.
 *
 * Run: node tooling/scripts/build-registry.mjs   (from the repo root)
 * Then: npx shadcn build   (emits public/r/*.json)
 *
 * Sources live in the workspace packages:
 *   packages/ui/src/<slug>/<slug>.tsx (+ sibling registry.json)
 *   foundations: packages/utils, packages/icons, packages/hooks,
 *                packages/ui/src/{theme,motion}
 *   tokens:      packages/tokens/src/index.css (split CSS, bundled below)
 *
 * Package sources use workspace specifiers (@kumi/*) and internal relative
 * imports (../<slug>/<slug>), so each component is staged to
 * .kumi-registry/<slug>.tsx with specifiers rewritten to the public shape
 * the registry has always shipped:
 *   ../<slug>/<slug>            -> @/components/ui/<slug>
 *   ../../<cat>/<slug>/<slug>   -> @/components/ui/<slug>  (legacy grouped)
 *   @kumi/utils                -> @/lib/utils
 *   @kumi/icons                -> @/lib/icons
 *   @kumi/hooks                -> @/hooks/use-mobile
 *   @kumi/ui/theme             -> @/lib/theme
 *   @kumi/ui/motion            -> @/lib/motion
 * `shadcn build` then inlines the staged (real) source into each item.
 * The tokens entry is bundled the same way: local @imports are inlined
 * recursively (deduped) into .kumi-registry/system02.css.
 *
 * The registry is shadcn-compatible: consumers add
 *   "@kumi": "https://kumi.aethlon.xyz/r/{name}.json"
 * to components.json → registries, then run
 *   npx shadcn@latest add @kumi/button
 */

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, resolve } from "node:path"

const ROOT = process.cwd()
const UI_SRC_DIR = join(ROOT, "packages/ui/src")
const TOKENS_ENTRY = join(ROOT, "packages/tokens/src/index.css")
const STAGE_DIR = join(ROOT, ".kumi-registry")

const HOMEPAGE = "https://kumi.aethlon.xyz"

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

/* workspace specifiers -> public registry specifiers (exact match) */
const SPECIFIER_REWRITES = {
  "@kumi/utils": "@/lib/utils",
  "@kumi/icons": "@/lib/icons",
  "@kumi/hooks": "@/hooks/use-mobile",
  "@kumi/ui/theme": "@/lib/theme",
  "@kumi/ui/motion": "@/lib/motion",
}

/*
 * ../<slug>[/<slug>] (flat layout) and ../../<cat>/<slug>[/<slug>]
 * (legacy grouped layout) -> @/components/ui/<slug>
 */
const COMPONENT_RELATIVE_RE = /^(?:\.\.\/)+(?:[^/]+\/)?([^/]+)(?:\/\1)?$/

const BASE_ITEMS = [
  {
    name: "utils",
    type: "registry:lib",
    title: "Utils",
    description: "The cn() class-merge helper.",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "packages/utils/src/cn.ts", type: "registry:lib" }],
  },
  {
    name: "icons",
    type: "registry:lib",
    title: "Icons",
    description: "Phosphor icon wrappers used across the library.",
    dependencies: ["@phosphor-icons/react"],
    files: [{ path: "packages/icons/src/index.ts", type: "registry:lib" }],
  },
  {
    name: "theme",
    type: "registry:lib",
    title: "Theme",
    description: "ThemeProvider and useTheme. Toggles the .light class.",
    files: [{ path: "packages/ui/src/theme.tsx", type: "registry:lib" }],
  },
  {
    name: "motion",
    type: "registry:lib",
    title: "Motion",
    description: "Eased tween presets for motion/react. No springs.",
    dependencies: ["motion"],
    files: [{ path: "packages/ui/src/motion.ts", type: "registry:lib" }],
  },
  {
    name: "use-mobile",
    type: "registry:hook",
    title: "Use mobile",
    description: "Breakpoint hook used by the sidebar.",
    files: [{ path: "packages/hooks/src/use-mobile.ts", type: "registry:hook" }],
  },
  {
    name: "system02",
    type: "registry:file",
    title: "Kumi tokens",
    description:
      "Token layer, base styles and motion utilities. Import it from your Tailwind entry.",
    files: [
      {
        /* bundled single CSS, written to the stage dir in main() */
        path: ".kumi-registry/system02.css",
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

function publicSpecifier(specifier) {
  if (Object.hasOwn(SPECIFIER_REWRITES, specifier))
    return SPECIFIER_REWRITES[specifier]
  const relative = COMPONENT_RELATIVE_RE.exec(specifier)
  if (relative) return `@/components/ui/${relative[1]}`
  return specifier
}

/* Rewrite import/export specifiers to the public registry shape. */
function rewriteSpecifiers(source) {
  return source.replace(
    /(from\s+|import\s+)(["'])([^"']+)\2/g,
    (match, prefix, quote, specifier) =>
      `${prefix}${quote}${publicSpecifier(specifier)}${quote}`,
  )
}

/* packages/ui/src/<slug>/<slug>.tsx (+ sibling registry.json) */
function scanComponents() {
  const components = []
  for (const entry of readdirSync(UI_SRC_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const slug = entry.name
    const componentDir = join(UI_SRC_DIR, slug)
    const sourceAbs = join(componentDir, `${slug}.tsx`)
    if (!existsSync(sourceAbs)) continue
    components.push({ slug, componentDir, sourceAbs })
  }

  const seen = new Set()
  for (const component of components) {
    if (seen.has(component.slug)) {
      console.error(`duplicate component slug: ${component.slug}`)
      process.exit(1)
    }
    seen.add(component.slug)
  }

  return components.sort((a, b) => a.slug.localeCompare(b.slug))
}

function componentMeta(component) {
  const metaPath = join(component.componentDir, "registry.json")
  if (!existsSync(metaPath)) return {}
  try {
    const meta = JSON.parse(readFileSync(metaPath, "utf8"))
    return { title: meta.title, description: meta.description }
  } catch {
    return {}
  }
}

/* Dependencies are detected on the staged (rewritten) content. */
function componentItem(component, stagedSource) {
  const { slug } = component
  const meta = componentMeta(component)
  const title = meta.title ?? titleize(slug)
  const description =
    meta.description ?? `Kumi ${titleize(slug)} component, built on Base UI.`

  const dependencies = new Set()
  const registryDependencies = new Set()

  for (const specifier of importsOf(stagedSource)) {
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
    title,
    description,
    files: [{ path: `.kumi-registry/${slug}.tsx`, type: "registry:ui" }],
  }
  if (dependencies.size) item.dependencies = [...dependencies].sort()
  if (registryDependencies.size)
    item.registryDependencies = [...registryDependencies].sort()

  return item
}

/*
 * Inline local @imports recursively (resolved relative to the importing
 * file, each file inlined once). Non-local @imports are preserved.
 *
 * The bundle is a distribution artifact, so comments are stripped
 * (`/*! … *\/` important comments kept). This also keeps package-internal
 * commentary (e.g. the `@kumi/tokens` header) out of the shipped CSS.
 */
function bundleCss(entryAbsPath) {
  const seen = new Set()
  const inline = (absPath) => {
    const key = resolve(absPath)
    if (seen.has(key)) return ""
    seen.add(key)
    const css = readFileSync(absPath, "utf8")
    return css.replace(
      /@import\s+(?:url\()?["']([^"']+)["']\)?\s*;/g,
      (match, specifier) =>
        specifier.startsWith(".")
          ? inline(join(dirname(absPath), specifier))
          : match,
    )
  }
  return inline(entryAbsPath).replace(/\/\*(?![!])[\s\S]*?\*\//g, "")
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */

const components = scanComponents()
if (components.length === 0) {
  console.error(`no components found under ${UI_SRC_DIR}`)
  process.exit(1)
}

rmSync(STAGE_DIR, { recursive: true, force: true })
mkdirSync(STAGE_DIR, { recursive: true })

const componentItems = components.map((component) => {
  const staged = rewriteSpecifiers(
    readFileSync(component.sourceAbs, "utf8"),
  )
  writeFileSync(join(STAGE_DIR, `${component.slug}.tsx`), staged)
  return componentItem(component, staged)
})

writeFileSync(join(STAGE_DIR, "system02.css"), bundleCss(TOKENS_ENTRY))

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "kumi",
  homepage: HOMEPAGE,
  items: [...BASE_ITEMS, ...componentItems],
}

writeFileSync(
  join(ROOT, "registry.json"),
  `${JSON.stringify(registry, null, 2)}\n`,
)

console.log(
  `registry.json written · ${registry.items.length} items (${components.length} components)`,
)
