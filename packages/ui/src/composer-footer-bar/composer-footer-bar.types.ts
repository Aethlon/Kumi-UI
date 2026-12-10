import type * as React from "react"

export interface ComposerFooterBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Left meta/hint content. Defaults to the Enter/Shift+Enter keyboard hints. */
  hint?: React.ReactNode
  /** Set false to drop the default keyboard hints when no `hint` is given. */
  showKeyboardHints?: boolean
  /** Right-side counter/readout (dotmatrix). */
  counter?: React.ReactNode
  /** Right-side actions. Falls back to `children` when omitted. */
  actions?: React.ReactNode
  children?: React.ReactNode
}
