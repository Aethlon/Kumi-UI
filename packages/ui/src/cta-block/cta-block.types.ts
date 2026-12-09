import type * as React from "react"

export interface CtaBlockProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Optional dotmatrix eyebrow above the heading (telemetry-style meta). */
  eyebrow?: React.ReactNode
  /** Centered heading. Rendered as an `<h2>` and used as the section label. */
  title: React.ReactNode
  /** Supporting line below the heading. */
  description?: React.ReactNode
  /** Optional dotmatrix footnote below the actions (e.g. "No credit card required"). */
  meta?: React.ReactNode
  /** Primary CTA label. Omit to render no primary action. */
  primaryLabel?: string
  /** When set, the primary CTA renders as an anchor (styled with `buttonVariants`). */
  primaryHref?: string
  /** Primary CTA click handler (button form only). */
  onPrimaryClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Secondary ghost-link label. Omit to render no secondary action. */
  secondaryLabel?: string
  /** When set, the secondary action renders as an anchor (styled with `buttonVariants`). */
  secondaryHref?: string
  /** Secondary action click handler (button form only). */
  onSecondaryClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Disables both actions when rendered as buttons; ignored for the href (anchor) form. */
  disabled?: boolean
  /** Extra content rendered between the supporting line and the actions. */
  children?: React.ReactNode
}
