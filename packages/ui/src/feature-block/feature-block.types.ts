import type * as React from "react"

export interface FeatureBlockItem {
  /** Stable list key. Falls back to a string title, then the index. */
  id?: string
  /** Icon node (Phosphor, `weight="light"`), rendered in a tonal square. */
  icon?: React.ReactNode
  /** Feature title. */
  title: React.ReactNode
  /** One-line feature copy shown under the title. */
  description?: React.ReactNode
}

export interface FeatureBlockProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Small telemetry eyebrow above the section title. */
  eyebrow?: React.ReactNode
  /** Section heading, rendered as an `h2`. */
  title?: React.ReactNode
  /** One-line section intro shown under the title. */
  description?: React.ReactNode
  /** Feature cells to render in the grid. Ignored when `children` are given. */
  features?: readonly FeatureBlockItem[]
  /** Extra classes merged onto the grid. */
  gridClassName?: string
  /** Custom grid content, rendered inside the grid instead of `features`. */
  children?: React.ReactNode
}
