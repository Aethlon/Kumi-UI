import type * as React from "react"

export interface FocusScopeProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  /** Trap behaviour active. @default true */
  enabled?: boolean
  /** Wrap Tab from last item back to first. @default true */
  loop?: boolean
  /** Focus the first focusable descendant when activated. @default true */
  autoFocus?: boolean
  /** Restore focus to the previously focused element on deactivate/unmount. @default true */
  restoreFocus?: boolean
  /** Called when Escape is pressed inside the scope. */
  onEscape?: () => void
}
