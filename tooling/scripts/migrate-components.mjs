/*
 * Stage 2 of the packages/ui migration: move every component source from the
 * flat src/components/ui/<slug>.tsx layout into
 *
 *   packages/ui/src/<category>/<slug>/<slug>.tsx   the component
 *   packages/ui/src/<category>/<slug>/index.ts     folder entry
 *   packages/ui/src/<category>/<slug>/registry.json metadata (component contract)
 *
 * Import policy inside the package:
 *   @/components/ui/x        -> ../../<category>/<x>/<x>   (relative, no app alias)
 *   @/lib/utils              -> @kumi/utils
 *   @/lib/icons              -> @kumi/icons
 *   @/hooks/use-mobile       -> @kumi/hooks
 *   @/lib/theme              -> @kumi/ui/theme
 *   @/lib/motion             -> @kumi/ui/motion
 *
 * The old flat file stays as a one-line bridge so the docs app, demos and the
 * library entry keep working until imports are flipped in Stage 3.
 *
 * Run: node tooling/scripts/migrate-components.mjs
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const UI_DIR = join(ROOT, "src/components/ui")
const PKG = join(ROOT, "packages/ui/src")

const CATEGORY_DIR = {
  Core: "core",
  Forms: "forms",
  Navigation: "navigation",
  Overlays: "overlays",
  "Data display": "data-display",
  Conversation: "conversation",
  Composer: "composer",
  Agents: "agents",
  Developer: "developer",
  Intelligence: "intelligence",
  Generative: "generative",
}

/* ---------------------------------------------------------------- catalog -- */

const catalogSource = readFileSync(join(ROOT, "src/docs/catalog.ts"), "utf8")
const catalog = new Map()
for (const match of catalogSource.matchAll(
  /^\s{2}"?([a-z0-9-]+)"?:\s*\{\s*title:\s*"((?:[^"\\]|\\.)*)",\s*description:\s*"((?:[^"\\]|\\.)*)",\s*category:\s*"([^"]+)"/gm,
)) {
  const [, slug, title, description, category] = match
  catalog.set(slug, {
    title: title.replace(/\\"/g, '"'),
    description: description.replace(/\\"/g, '"'),
    category,
  })
}

const slugs = readdirSync(UI_DIR)
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.replace(/\.tsx$/, ""))
  .sort()

const folders = new Map()
const unknown = []
for (const slug of slugs) {
  const meta = catalog.get(slug)
  if (!meta) unknown.push(slug)
  const dir = CATEGORY_DIR[meta?.category] ?? "core"
  folders.set(slug, { dir, meta })
}

/* --------------------------------------------------------------- rewrite --- */

const PACKAGE_DEPS = [
  [/^@base-ui\/react(\/|$)/, "@base-ui/react"],
  [/^class-variance-authority$/, "class-variance-authority"],
  [/^cmdk$/, "cmdk"],
  [/^react-day-picker$/, "react-day-picker"],
  [/^@daypicker\/react$/, "@daypicker/react"],
  [/^input-otp$/, "input-otp"],
  [/^recharts$/, "recharts"],
  [/^@shadcn\/react(\/|$)/, "@shadcn/react"],
  [/^@phosphor-icons\/react$/, "@phosphor-icons/react"],
  [/^motion(\/|$)/, "motion"],
]

const FOUNDATIONS = [
  ["@/lib/utils", "@kumi/utils", "utils"],
  ["@/lib/icons", "@kumi/icons", "icons"],
  ["@/hooks/use-mobile", "@kumi/hooks", "use-mobile"],
  ["@/lib/theme", "@kumi/ui/theme", "theme"],
  ["@/lib/motion", "@kumi/ui/motion", "motion"],
]

function intraRelative(fromSlug, toSlug) {
  const target = folders.get(toSlug)
  if (!target) throw new Error(`unknown intra import target: ${toSlug} (from ${fromSlug})`)
  return `../../${target.dir}/${toSlug}/${toSlug}`
}

function rewrite(source, slug) {
  let out = source
  out = out.replace(
    /from\s+"@\/components\/ui\/([a-z0-9-]+)"/g,
    (_, target) => `from "${intraRelative(slug, target)}"`,
  )
  out = out.replace(
    /import\("@\/components\/ui\/([a-z0-9-]+)"\)/g,
    (_, target) => `import("${intraRelative(slug, target)}")`,
  )
  for (const [from, to] of FOUNDATIONS) out = out.split(from).join(to)
  return out
}

function detect(source) {
  const dependencies = new Set()
  const registryDependencies = new Set()
  for (const match of source.matchAll(/from\s+"([^"]+)"/g)) {
    const specifier = match[1]
    const packageDep = PACKAGE_DEPS.find(([pattern]) => pattern.test(specifier))
    if (packageDep) {
      dependencies.add(packageDep[1])
      continue
    }
    if (specifier.startsWith("../../")) {
      const parts = specifier.split("/")
      registryDependencies.add(parts.at(-1))
      continue
    }
    const foundation = FOUNDATIONS.find(([from]) => specifier === from)
    if (foundation) registryDependencies.add(foundation[2])
  }
  return { dependencies: [...dependencies].sort(), registryDependencies: [...registryDependencies].sort() }
}

/* ----------------------------------------------------------------- move ---- */

let moved = 0
const leftovers = []

for (const slug of slugs) {
  const { dir, meta } = folders.get(slug)
  const source = readFileSync(join(UI_DIR, `${slug}.tsx`), "utf8")
  const target = rewrite(source, slug)

  for (const match of target.matchAll(/from\s+"(@\/[^"]+)"/g)) leftovers.push(`${slug}: ${match[1]}`)
  for (const [foundation] of FOUNDATIONS)
    if (target.includes(foundation)) leftovers.push(`${slug}: ${foundation}`)

  const folder = join(PKG, dir, slug)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, `${slug}.tsx`), target)

  const hasDefault = /^\s*export\s+default\b/m.test(target)
  writeFileSync(
    join(folder, "index.ts"),
    `export * from "./${slug}"\n${hasDefault ? `export { default } from "./${slug}"\n` : ""}`,
  )

  const { dependencies, registryDependencies } = detect(target)
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: slug,
    type: "registry:ui",
    title: meta?.title ?? slug,
    description: meta?.description ?? `Kumi ${slug} component.`,
    category: meta?.category ?? "Core",
    version: "0.1.0",
    status: "stable",
    files: [{ path: `packages/ui/src/${dir}/${slug}/${slug}.tsx`, type: "registry:ui" }],
    capabilities: {
      ssr: true,
      darkMode: true,
      keyboardNavigation: true,
      responsive: true,
      reducedMotion: true,
    },
  }
  if (dependencies.length) item.dependencies = dependencies
  if (registryDependencies.length) item.registryDependencies = registryDependencies
  writeFileSync(join(folder, "registry.json"), `${JSON.stringify(item, null, 2)}\n`)

  /* bridge at the old location */
  writeFileSync(
    join(UI_DIR, `${slug}.tsx`),
    `/* Bridge (Stage 2): source moved to packages/ui/src/${dir}/${slug}/${slug}.tsx. */\nexport * from "../../../packages/ui/src/${dir}/${slug}"\n`,
  )
  moved += 1
}

/* ------------------------------------------------------------- foundations -- */

function moveFoundation(from, to, replaces = []) {
  if (!existsSync(from)) return
  let source = readFileSync(from, "utf8")
  for (const [a, b] of replaces) source = source.split(a).join(b)
  mkdirSync(join(to, ".."), { recursive: true })
  writeFileSync(to, source)
}

moveFoundation(join(ROOT, "src/lib/motion.ts"), join(PKG, "motion.ts"))
moveFoundation(join(ROOT, "src/lib/theme.tsx"), join(PKG, "theme.tsx"))

writeFileSync(
  join(ROOT, "src/lib/motion.ts"),
  `/* Bridge: implementation moved to @kumi/ui/motion (packages/ui/src/motion.ts). */\nexport * from "../../packages/ui/src/motion"\n`,
)
writeFileSync(
  join(ROOT, "src/lib/theme.tsx"),
  `/* Bridge: implementation moved to @kumi/ui/theme (packages/ui/src/theme.tsx). */\nexport * from "../../packages/ui/src/theme"\n`,
)

/* ------------------------------------------------------------ package entry */

const entry = [
  "/*",
  " * @kumi/ui — public entry. One line per component folder.",
  " * Generated by tooling/scripts/migrate-components.mjs; keep it sorted.",
  " */",
  'export * from "./foundations"',
  "",
  ...[...slugs].sort().map((slug) => {
    const { dir } = folders.get(slug)
    return `export * from "./${dir}/${slug}"`
  }),
  "",
].join("\n")
writeFileSync(join(PKG, "index.ts"), entry)

writeFileSync(
  join(PKG, "foundations.ts"),
  [
    "/* Foundations owned by packages/ui: theme provider and motion presets.",
    "   cn / icons / hooks are re-exported from their own packages. */",
    'export * from "./motion"',
    'export * from "./theme"',
    'export * from "@kumi/utils"',
    'export * from "@kumi/icons"',
    'export * from "@kumi/hooks"',
    "",
  ].join("\n"),
)

console.log(
  `migrated ${moved} components into packages/ui/src/<category>/<slug>/` +
    (unknown.length ? ` · no catalog entry: ${unknown.join(", ")}` : "") +
    (leftovers.length ? `\nLEFTOVER @/ IMPORTS (${leftovers.length}):\n${leftovers.slice(0, 20).join("\n")}` : "\nno @/ imports left in package sources"),
)
