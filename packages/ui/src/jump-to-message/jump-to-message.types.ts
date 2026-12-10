import type * as React from "react"

export interface JumpTarget {
  id: string
  label: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a short id ("#A013F"). */
  meta?: string
}

export interface JumpToMessageProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Jump targets offered in the menu. */
  targets?: JumpTarget[]
  /** Trigger button text. */
  label?: string
  /** Message shown in the menu when `targets` is empty. */
  emptyLabel?: string
  /** Fired with the chosen target — scroll to and highlight that message. */
  onJump?: (target: JumpTarget) => void
  children?: React.ReactNode
}
