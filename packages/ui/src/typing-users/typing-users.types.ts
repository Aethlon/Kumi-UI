import type * as React from "react"

export interface TypingUsersProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** People currently typing, by display name or `{ name }` objects. */
  users?: Array<string | { name: string }>
  /** Override the generated "X is typing" sentence. */
  label?: string
  /** Rendered when nobody is typing (defaults to nothing). */
  emptyLabel?: string
  children?: React.ReactNode
}

/** Dot pulse tone for the typing indicator. */
export type TypingUsersTone = "muted" | "brand"
