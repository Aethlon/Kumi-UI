import type * as React from "react"

export interface CodeHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onCopy">{
  /** File name, e.g. `theme.ts`. */
  filename?: string
  /** Directory path shown muted after the file name. */
  path?: string
  /** Language label rendered as a badge, e.g. `TypeScript`. */
  language?: string
  /** Source text for the built-in copy button. */
  code?: string
  /** Called with `code` after a copy. */
  onCopy?: (code: string) => void
  /** Show the copy button. Defaults to `true` when `code` or `onCopy` is set. */
  showCopy?: boolean
  /** Extra actions rendered at the trailing edge. */
  actions?: React.ReactNode
  /** Extra badge/meta node rendered before the actions. */
  badge?: React.ReactNode
  children?: React.ReactNode
}
