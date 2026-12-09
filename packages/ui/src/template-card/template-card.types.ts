import type * as React from "react"

/** Current values for `{placeholder}` tokens in a template, keyed by token name. */
export type TemplateCardValues = Record<string, string>

/** Payload handed to `onUse` when a template is applied. */
export interface TemplateCardUseDetail {
  title: string
  template: string
  /** Use count after this application (initial count + 1). */
  useCount: number
  values?: TemplateCardValues
}

export type TemplateCardProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  /** Template name shown in the card header. */
  title: string
  /**
   * Prompt text. `{name}` segments are placeholder tokens: they render in
   * brand inside the preview and are listed under it until a value arrives.
   */
  template: string
  /** Category label rendered as a badge beside the title. */
  category?: string
  /** Optional leading glyph in a muted tile beside the title. */
  icon?: React.ReactNode
  /** Values substituted for `{name}` tokens in the preview. */
  values?: TemplateCardValues
  /** Initial use count shown in dotmatrix. Increments internally on apply. */
  useCount?: number
  /** Controlled applied state. Pair with `onAppliedChange`. */
  applied?: boolean
  /** Initial applied state when uncontrolled. Defaults to false. */
  defaultApplied?: boolean
  /** Disables the Use button. An empty template disables it too. */
  disabled?: boolean
  /** Fired with the next count when the template transitions to applied. */
  onUse?: (detail: TemplateCardUseDetail) => void
  /** Fired on every applied-state transition (apply and un-apply). */
  onAppliedChange?: (applied: boolean) => void
  /** Extra content rendered between the variables row and the footer. */
  children?: React.ReactNode
}
