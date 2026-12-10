import type * as React from "react"

export interface SnippetBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onCopy">{
  title: string
  /** Snippet source; a one-line preview is shown, full text goes to copy/insert. */
  code: string
  language?: string
  onInsert?: (code: string) => void
  insertLabel?: string
  onCopy?: (code: string) => void
  /** Show the dismiss button. Defaults to `true`. */
  dismissible?: boolean
  /** Controlled dismissed state. */
  dismissed?: boolean
  defaultDismissed?: boolean
  onDismiss?: () => void
}
