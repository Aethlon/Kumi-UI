import type * as React from "react"

export interface SummarySection {
  /** Stable key / controlled active value. */
  id: string
  /** Section tab label. */
  title: string
  /** Section body; rendered when the section is active. */
  body?: React.ReactNode
  /** Bullet lines rendered under `body`. */
  bullets?: React.ReactNode[]
  /** Optional count shown on the tab; defaults to `bullets.length`. */
  count?: number
}

export interface SummaryPanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** Panel heading. */
  title?: React.ReactNode
  /** Secondary line under the heading. */
  subtitle?: React.ReactNode
  /** Sections shown as tabs; the first is active by default. */
  sections: SummarySection[]
  /** Controlled active section id. */
  activeId?: string
  /** Initial active section id when uncontrolled. */
  defaultActiveId?: string
  /** Empty-state copy when `sections` is empty. */
  emptyLabel?: React.ReactNode
  /** Fired with the next active section id. */
  onSectionChange?: (id: string) => void
}
