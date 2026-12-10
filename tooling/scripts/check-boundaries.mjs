#!/usr/bin/env node
/*
 * Enforces architecture/package-boundaries.md at the import level.
 *
 *   node tooling/scripts/check-boundaries.mjs
 *
 * Scans every package and app source for imports that point up the ladder
 * (apps -> packages is fine, packages -> apps is not), across the app alias,
 * or outside the package. Exits 1 and prints `file:line specifier` on failure.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join, relative, resolve, sep } from "node:path"

const ROOT = process.cwd()
const SRC_EXT = /\.(ts|tsx)$/
const IGNORED = new Set(["node_modules", "dist", ".kumi-registry", "coverage"])

const violations = []
let scanned = 0

function sources(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED.has(entry.name)) sources(join(dir, entry.name), out)
    } else if (SRC_EXT.test(entry.name) && !/\.(test|spec)\.[jt]sx?$/.test(entry.name)) {
      out.push(join(dir, entry.name))
    }
  }
  return out
}

function specifiers(source) {
  const found = []
  // Anchor on statement-start import/export so the words "from"/"import"
  // inside string literals (e.g. id: "import") don't false-positive, and
  // forbid newline-spanning specifiers (real specifiers never span lines).
  const patterns = [
    /(?:^|\n)[ \t]*(?:import|export)\b[\s\S]*?\bfrom\s*"([^"\n]+)"/g,
    /(?:^|\n)[ \t]*import\s*"([^"\n]+)"/g,
    /(?:^|\n)[^\n]*?\bimport\s*\(\s*"([^"\n]+)"/g,
  ]
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) found.push(match[1])
  }
  return found
}

function fail(file, specifier, why) {
  violations.push({ file: relative(ROOT, file).split(sep).join("/"), specifier, why })
}

const inside = (parent, target) => {
  const rel = relative(parent, target)
  return rel === "" || (!rel.startsWith("..") && !rel.startsWith(sep) && !/^[A-Za-z]:/.test(rel))
}

const RULES = {
  tokens: { allow: [], deny: [/^@kumi\//] },
  utils: { allow: [/^clsx$/, /^tailwind-merge$/], deny: [/^@kumi\//, /^react/] },
  hooks: { allow: [/^react(\/|$)/, /^@kumi\/utils$/], deny: [/^@kumi\/(ui|icons|blocks)/] },
  icons: { allow: [/^react(\/|$)/, /^@phosphor-icons\/react/], deny: [/^@kumi\/(ui|blocks)/] },
  ui: {
    allow: [
      /^@kumi\//,
      /^react(\/|$)/,
      /^react-dom(\/|$)/,
      /^motion(\/|$)/,
      /^@base-ui\//,
      /^@phosphor-icons\//,
      /^class-variance-authority$/,
      /^cmdk(\/|$)/,
      /^recharts(\/|$)/,
      /^react-day-picker(\/|$)/,
      /^input-otp$/,
      /^@shadcn\/react(\/|$)/,
    ],
    deny: [/^@\//, /^@kumi\/(blocks|registry)/],
  },
  blocks: { allow: [/^@kumi\//, /^react(\/|$)/], deny: [/^@\/|^@kumi\/registry/] },
  registry: { allow: [], deny: [/^@kumi\/(ui|blocks)/] },
}

for (const name of readdirSync(join(ROOT, "packages"), { withFileTypes: true })) {
  if (!name.isDirectory()) continue
  const rule = RULES[name.name]
  if (!rule) continue
  const packageDir = join(ROOT, "packages", name.name)
  for (const file of sources(join(packageDir, "src"))) {
    scanned += 1
    for (const specifier of specifiers(readFileSync(file, "utf8"))) {
      if (rule.deny.some((pattern) => pattern.test(specifier))) {
        fail(file, specifier, `${name.name} may not import this`)
        continue
      }
      if (specifier.startsWith(".")) {
        if (!inside(packageDir, resolve(dirname(file), specifier))) {
          fail(file, specifier, "relative import escapes the package")
        }
        continue
      }
      if (!rule.allow.some((pattern) => pattern.test(specifier))) {
        fail(file, specifier, `not in the ${name.name} allowlist`)
      }
    }
  }
}

if (existsSync(join(ROOT, "apps"))) {
  for (const app of readdirSync(join(ROOT, "apps"), { withFileTypes: true })) {
    if (!app.isDirectory()) continue
    for (const file of sources(join(ROOT, "apps", app.name, "src"))) {
      scanned += 1
      for (const specifier of specifiers(readFileSync(file, "utf8"))) {
        if (/^@\/(components|lib|docs)(\/|$)/.test(specifier) || /^src\/(components|lib|docs)/.test(specifier)) {
          fail(file, specifier, "apps must import @kumi/*, not the legacy src tree")
        }
      }
    }
  }
}

if (violations.length) {
  console.error(`\n${violations.length} boundary violation(s)\n`)
  for (const violation of violations) {
    console.error(`${violation.file}  ${violation.specifier}`)
    console.error(`    ${violation.why}`)
  }
  console.error("\nSee architecture/package-boundaries.md.\n")
  process.exit(1)
}

console.log(`boundaries OK · ${scanned} files scanned`)
