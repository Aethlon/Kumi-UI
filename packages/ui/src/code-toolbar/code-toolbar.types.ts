import type * as React from "react"

export interface CodeToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onCopy">{
  /** Source text copied by the Copy action. */
  code?: string
  /** Controlled wrap-lines state. */
  wrap?: boolean
  defaultWrap?: boolean
  onWrapChange?: (wrap: boolean) => void
  /** Controlled expanded state. */
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  /** Called with `code` after a copy. Clipboard writes are best-effort. */
  onCopy?: (code: string) => void
  showCopy?: boolean
  showWrap?: boolean
  showExpand?: boolean
  /** Extra actions rendered before the built-in ones. */
  children?: React.ReactNode
}
