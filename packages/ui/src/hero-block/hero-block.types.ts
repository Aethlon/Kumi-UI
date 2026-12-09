import type * as React from "react"

export interface HeroBlockAction {
  /** CTA label content. */
  label: React.ReactNode
  /** When set, the CTA renders as an anchor (Button `render` pattern). */
  href?: string
  /** Click handler for button CTAs (and anchor CTAs, e.g. analytics). */
  onClick?: () => void
  /**
   * Trailing icon node. Omit for the default (ArrowRight on the primary
   * action, none on the secondary); pass `null` to render no icon.
   */
  icon?: React.ReactNode
  disabled?: boolean
  ariaLabel?: string
}

export interface HeroBlockProps extends React.HTMLAttributes<HTMLElement> {
  /** Small eyebrow label, rendered inside an outline Badge. */
  eyebrow?: React.ReactNode
  /**
   * Large display heading. When a plain string, the first occurrence of
   * `accentWord` is wrapped in `font-emphasis` (see `emphasizeAccent`).
   * When a ReactNode, render it as-is and apply `font-emphasis` yourself.
   */
  heading?: React.ReactNode
  /** Word inside a string `heading` to emphasize. Default: `"autonomous"`. */
  accentWord?: string
  /** Wrap `accentWord` in `font-emphasis`. Default: `true`. */
  emphasizeAccent?: boolean
  /** Subcopy paragraph under the heading. */
  description?: React.ReactNode
  /** Primary CTA. Pass `null` to hide. */
  primaryAction?: HeroBlockAction | null
  /** Secondary CTA. Pass `null` to hide. */
  secondaryAction?: HeroBlockAction | null
  /** Mono telemetry line under the CTAs, rendered with `font-dotmatrix`. */
  meta?: React.ReactNode
  /** Optional extra content rendered between the CTAs and the meta line. */
  children?: React.ReactNode
}
