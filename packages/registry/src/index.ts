/*
 * @kumi/registry — typed, dependency-free metadata helpers for the registry
 * build pipeline (tooling/scripts/build-registry.mjs, `shadcn build`).
 * No imports: this module is pure contracts and URL builders.
 */

export type RegistryCategory =
  | "Core"
  | "Forms"
  | "Navigation"
  | "Overlays"
  | "Data display"
  | "Conversation"
  | "Composer"
  | "Agents"
  | "Developer"
  | "Intelligence"
  | "Generative"

export const REGISTRY_CATEGORIES: readonly RegistryCategory[] = [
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

export function isRegistryCategory(value: string): value is RegistryCategory {
  return (REGISTRY_CATEGORIES as readonly string[]).includes(value)
}

export type RegistryStatus = "draft" | "stable" | "beta"

export interface RegistryCapabilities {
  ssr: boolean
  darkMode: boolean
  keyboardNavigation: boolean
  responsive: boolean
  reducedMotion: boolean
}

export interface RegistryFile {
  path: string
  type: string
}

export interface RegistryItem {
  name: string
  type: string
  title: string
  description: string
  category: RegistryCategory
  version: string
  status: RegistryStatus
  files: RegistryFile[]
  dependencies?: string[]
  registryDependencies?: string[]
  capabilities: RegistryCapabilities
}

/** Public path of an item: `registryItemPath("button")` -> `/r/button.json`. */
export function registryItemPath(name: string): string {
  return `/r/${name}.json`
}

/** shadcn install command: `npx shadcn@latest add @kumi/<name>`. */
export function installCommand(name: string): string {
  return `npx shadcn@latest add @kumi/${name}`
}
