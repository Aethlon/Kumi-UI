/*
 * Architecture guardrails. These tests fail the build when the repository
 * stops matching the contract in architecture/component-standard.md, so a
 * structural regression cannot reach main silently.
 *
 * They are filesystem assertions, not component tests: fast and deterministic.
 *
 * @vitest-environment node
 */

import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = process.cwd()
const UI_SRC = join(ROOT, "packages/ui/src")
const LEGACY_UI = join(ROOT, "src/components/ui")
const CATEGORIES = [
  "Core",
  "Forms",
  "Navigation",
  "Overlays",
  "Data display",
  "Conversation",
  "Composer",
  "Agents",
  "Developer",
  "Intelligence",
  "Generative",
]

function componentFolders() {
  return readdirSync(UI_SRC, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ slug: entry.name, dir: join(UI_SRC, entry.name) }))
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) return sourceFiles(full)
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : []
  })
}

describe("packages/ui component contract", () => {
  const folders = componentFolders()

  it("discovers a component folder per component", () => {
    expect(folders.length).toBeGreaterThanOrEqual(298)
  })

  it("every component folder has source, entry, metadata, example and guide", () => {
    const missing: string[] = []
    for (const { slug, dir } of folders) {
      for (const file of [
        `${slug}.tsx`,
        `${slug}.variants.ts`,
        `${slug}.types.ts`,
        `${slug}.test.tsx`,
        "index.ts",
        "registry.json",
        `examples/${slug}.tsx`,
        `docs/${slug}.mdx`,
      ]) {
        if (!existsSync(join(dir, file))) missing.push(`${slug}/${file}`)
      }
    }
    expect(missing).toEqual([])
  })

  it("variant, type and test modules agree with the component", () => {
    const problems: string[] = []
    for (const { slug, dir } of folders) {
      const source = readFileSync(join(dir, `${slug}.tsx`), "utf8")
      const variants = readFileSync(join(dir, `${slug}.variants.ts`), "utf8")
      const types = readFileSync(join(dir, `${slug}.types.ts`), "utf8")
      const test = readFileSync(join(dir, `${slug}.test.tsx`), "utf8")

      const exportsVariants = /export\s+(?:const|\{)[^;]*\b\w*Variants\b/.test(source)
      const exportsProps = /export\s+(?:interface|type)\s+\w+Props\b/.test(source)

      if (exportsVariants && !variants.includes('from "./' + slug + '"')) {
        problems.push(`${slug}: variants exist in source but not in the module`)
      }
      if (exportsProps && !types.includes('from "./' + slug + '"')) {
        problems.push(`${slug}: props type exists in source but not in the module`)
      }
      if (!/\.\/examples\//.test(test) && !/from "\.\/\w/.test(test)) {
        problems.push(`${slug}: test does not render the component or its example`)
      }
    }
    expect(problems).toEqual([])
  })

  it("registry.json agrees with the folder it lives in", () => {
    const problems: string[] = []
    for (const { slug, dir } of folders) {
      const file = join(dir, "registry.json")
      if (!existsSync(file)) continue
      const item = JSON.parse(readFileSync(file, "utf8")) as {
        name: string
        type: string
        files?: { path: string }[]
        capabilities?: Record<string, boolean>
      }
      if (item.name !== slug) problems.push(`${slug}: name=${item.name}`)
      if (item.type !== "registry:ui") problems.push(`${slug}: type=${item.type}`)
      if (!item.files?.length) problems.push(`${slug}: no files`)
      for (const capability of ["ssr", "darkMode", "keyboardNavigation", "responsive", "reducedMotion"]) {
        if (!item.capabilities?.[capability]) problems.push(`${slug}: capability ${capability}`)
      }
    }
    expect(problems).toEqual([])
  })

  it("package sources never import from the app alias", () => {
    const offenders: string[] = []
    for (const file of sourceFiles(UI_SRC)) {
      const source = readFileSync(file, "utf8")
      for (const match of source.matchAll(/from\s+"(@\/[^"]+)"/g)) {
        offenders.push(`${file.replace(ROOT + "\\", "").replaceAll("\\", "/")}: ${match[1]}`)
      }
    }
    expect(offenders).toEqual([])
  })

  it("package sources resolve foundations through @kumi packages only", () => {
    const allowed = [/^@kumi\/ui\//, /^@kumi\/utils$/, /^@kumi\/icons$/, /^@kumi\/hooks$/]
    const offenders: string[] = []
    for (const file of sourceFiles(UI_SRC)) {
      const source = readFileSync(file, "utf8")
      for (const match of source.matchAll(/from\s+"(@kumi\/[^"]+)"/g)) {
        if (!allowed.some((pattern) => pattern.test(match[1]))) offenders.push(`${file}: ${match[1]}`)
      }
    }
    expect(offenders).toEqual([])
  })
})

describe("legacy bridge layer", () => {
  it("every legacy component file is a pointer into packages/ui", () => {
    if (!existsSync(LEGACY_UI)) return
    const offenders = readdirSync(LEGACY_UI)
      .filter((file) => file.endsWith(".tsx"))
      .map((file) => ({ file, source: readFileSync(join(LEGACY_UI, file), "utf8") }))
      .filter(({ source }) => !source.includes('from "../../../packages/ui/src/'))
      .map(({ file }) => file)
    expect(offenders).toEqual([])
  })
})
