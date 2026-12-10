import type * as React from "react"

export interface NavListProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Accessible name for the list; renders as `aria-label` on the `<ul>`. */
  label?: string
  /** List items — normally `<li>` rows containing links. */
  children?: React.ReactNode
}
