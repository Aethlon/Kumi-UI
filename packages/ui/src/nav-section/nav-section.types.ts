import type * as React from "react"

import type { NavSectionVariantProps } from "./nav-section.variants"

export interface NavSectionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    NavSectionVariantProps {
  /** Group label; also names the group via `aria-labelledby` when present. */
  label?: React.ReactNode
  /** Optional secondary line under the label. */
  description?: React.ReactNode
  /** Right-aligned slot in the label row (for example a count badge or add button). */
  action?: React.ReactNode
  children?: React.ReactNode
}
