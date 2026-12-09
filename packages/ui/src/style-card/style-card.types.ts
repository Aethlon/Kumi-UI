import type * as React from "react"

/** Semantic hue tokens a swatch may use. No raw hex or palette values. */
export type StyleSwatchToken =
  | "brand"
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "primary"
  | "muted"

export interface StyleSwatch {
  token: StyleSwatchToken
  /** Accessible / tooltip label. Defaults to the capitalised token name. */
  label?: string
}

export type StyleSwatchInput = StyleSwatchToken | StyleSwatch

export interface StyleCardProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "color" | "defaultValue"
> {
  /** Style preset name, e.g. "Cinematic". */
  name: string
  /** One-line descriptor under the name. */
  descriptor?: string
  /** Short badge label next to the name, e.g. "New" or "Popular". */
  badge?: string
  /**
   * Palette shown as the swatch strip. Each entry is a semantic token name
   * or `{ token, label }`. Defaults to a brand-led telemetry strip.
   */
  swatches?: StyleSwatchInput[]
  /**
   * Prompt text for this preset. Rendered truncated in the mono face and
   * copied verbatim by the copy-prompt button.
   */
  prompt?: string
  /** Controlled selected state. Pair with `onSelectedChange`. */
  selected?: boolean
  /** Initial selected state when uncontrolled. */
  defaultSelected?: boolean
  /** Called with the next selected value when the apply/select button toggles. */
  onSelectedChange?: (selected: boolean) => void
  /** Called after the copy-prompt button writes the prompt. */
  onCopyPrompt?: (prompt: string) => void
  /** Label for the apply button. Defaults to "Apply". */
  applyLabel?: string
  /** Label shown while selected. Defaults to "Applied". */
  selectedLabel?: string
  /** Disables the apply and copy buttons. */
  disabled?: boolean
  /** Optional dotmatrix meta line, e.g. a seed range or version. */
  meta?: string
  /** Extra content rendered below the prompt row. */
  children?: React.ReactNode
}
