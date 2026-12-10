import type * as React from "react"

import type { TerminalLine } from "../terminal/terminal"

/** Line shape shared with the shipped Terminal primitive. */
export type ConsolePanelLine = TerminalLine

export interface ConsolePanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClear" | "onSubmit"> {
  lines?: ConsolePanelLine[]
  title?: string
  promptLabel?: string
  promptContext?: string
  placeholder?: string
  /** Trimmed input on Enter; the panel clears the field itself. */
  onSubmit?: (input: string) => void
  /** Renders the clear button in the header when provided. */
  onClear?: () => void
  /** Hide the input row for a read-only console. */
  showInput?: boolean
  /** Hide the dotmatrix footer (line count + hint). */
  showFooter?: boolean
  inputLabel?: string
  emptyText?: string
}
