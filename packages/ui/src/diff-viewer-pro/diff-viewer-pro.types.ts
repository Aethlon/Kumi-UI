import type * as React from "react"

export type DiffViewerProLineKind = "add" | "del" | "ctx" | "hunk"

export interface DiffViewerProLine {
  kind: DiffViewerProLineKind
  text: string
  oldNo?: number | null
  newNo?: number | null
}

export interface DiffViewerProProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Unified diff text. Parsed into gutter-numbered lines when `lines` is absent. */
  code?: string
  /** Structured lines. Prefer this over `code` when you already have parsed hunks. */
  lines?: DiffViewerProLine[]
  filename?: string
  /** Wrap long lines instead of scrolling the diff internally. */
  wrap?: boolean
  showGutter?: boolean
}
