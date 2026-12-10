import type * as React from "react"

import type { NavDividerVariantProps } from "./nav-divider.variants"

export interface NavDividerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    NavDividerVariantProps {
  /** Optional inline label, rendered in dotmatrix meta type. Horizontal only. */
  label?: React.ReactNode
  /** Where the label sits along the rule. Horizontal only. */
  labelAlign?: "start" | "center" | "end"
  /** `"vertical"` renders a decorative self-stretching rule (label ignored). */
  orientation?: "horizontal" | "vertical"
  /** Alternative inline label content when `label` is omitted. Horizontal only. */
  children?: React.ReactNode
}
