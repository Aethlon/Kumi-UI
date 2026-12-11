import type * as React from "react"

export interface FormSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Section heading text, rendered as the section heading. */
  title?: React.ReactNode
  /** Supporting copy under the heading. */
  description?: React.ReactNode
  /** Optional trailing header content, e.g. a status badge or a small action. */
  meta?: React.ReactNode
  /** Makes the body collapsible behind a chevron button in the heading. Off by default. */
  collapsible?: boolean
  /** Controlled collapsed state when `collapsible` is set. */
  open?: boolean
  /** Initial open state for uncontrolled collapsible sections. Defaults to `true`. */
  defaultOpen?: boolean
  /** Called when the chevron toggles a collapsible section. */
  onOpenChange?: (open: boolean) => void
  /** Section body. */
  children?: React.ReactNode
}
