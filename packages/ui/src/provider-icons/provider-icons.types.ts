import type * as React from "react"

import type { IconComponent } from "@kumi/icons"

export interface ProviderIconEntry {
  /** Stable id, also the default tile key. */
  id: string
  /** Display name, e.g. `"Anthropic"`. */
  label: string
  /** Semantic icon name for `resolveIcon`, e.g. `"anthropic"`. */
  semantic: string
  /** Named `@kumi/icons` export, e.g. `"AnthropicIcon"` (copy payload). */
  exportName: string
  icon: IconComponent
}

export interface ProviderIconsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Icons to list. Defaults to the built-in 40 AI providers. */
  providers?: ProviderIconEntry[]
  /** Card title. Defaults to `"AI provider icons"`. */
  title?: React.ReactNode
  /** Fired with the entry when its import snippet is copied. */
  onCopy?: (entry: ProviderIconEntry) => void
}
