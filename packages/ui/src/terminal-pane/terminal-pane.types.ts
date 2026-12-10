import type * as React from "react"

import type { TerminalLine } from "../terminal/terminal"

/** Line shape shared with the shipped Terminal primitive. */
export type TerminalPaneLine = TerminalLine

export interface TerminalPaneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** Command / output / error lines, newest last. */
  lines?: TerminalPaneLine[]
  /** Prompt prefix shown on command lines and the input row. */
  promptLabel?: string
  /** Prefix before the prompt ("user@host ~/cwd"). */
  promptContext?: string
  placeholder?: string
  /** Fired with the trimmed command on Enter. The pane clears the input. */
  onSubmit?: (command: string) => void
  /** Hide the input row for a read-only pane. */
  showInput?: boolean
  inputLabel?: string
  emptyText?: string
}
