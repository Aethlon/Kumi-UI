import type * as React from "react"

export interface ReportSection {
  /** Stable key / controlled active value. */
  id: string
  /** Section heading shown in the table of contents. */
  title: string
  /** Section body; rendered in the scrolling reading pane. */
  body: React.ReactNode
  /** Optional dotmatrix meta, e.g. page or updated label. */
  meta?: React.ReactNode
}

export interface ReportPanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "defaultValue"> {
  /** Panel heading. */
  title?: React.ReactNode
  /** Secondary line under the heading. */
  subtitle?: React.ReactNode
  /** Report sections in reading order. */
  sections: ReportSection[]
  /** Controlled active section id. */
  activeId?: string
  /** Initial active section id when uncontrolled. */
  defaultActiveId?: string
  /** Empty-state copy when `sections` is empty. */
  emptyLabel?: React.ReactNode
  /** Fired with the next active section id (TOC, Previous, Next). */
  onSectionChange?: (id: string) => void
}
