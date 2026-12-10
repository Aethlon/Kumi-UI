import type * as React from "react"

export type TerminalTabStatus = "running" | "idle" | "error"

export interface TerminalTabItem {
  id: string
  label: string
  /** Small dotmatrix meta after the label (pid, cwd, port). */
  meta?: string
  /** Activity dot shown before the label. */
  status?: TerminalTabStatus
  /** Set false to pin the tab without a close button. Default true. */
  closable?: boolean
}

export interface TerminalTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: TerminalTabItem[]
  /** Controlled active tab id. */
  activeId?: string
  /** Initial active tab id when uncontrolled. */
  defaultActiveId?: string
  onTabChange?: (id: string) => void
  /** Renders a per-tab close button when provided. */
  onClose?: (id: string) => void
  /** Renders an add button when provided. */
  onAdd?: () => void
  addLabel?: string
}
