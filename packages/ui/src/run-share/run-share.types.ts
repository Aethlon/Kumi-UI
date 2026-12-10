import type * as React from "react"

export interface RunShareProps extends Omit<React.HTMLAttributes<HTMLElement>, "onCopy"> {
  /** Canonical share URL copied to the clipboard. */
  url?: string
  title?: string
  subtitle?: string
  label?: string
  copiedLabel?: string
  onCopy?: (url: string) => void
}
