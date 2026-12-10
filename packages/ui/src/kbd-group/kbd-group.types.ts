import type * as React from "react"

export interface KbdGroupItem {
  /** Plain-language shortcut name, shown on the left. */
  label: React.ReactNode
  /** Key labels rendered as a `KbdRow` sequence on the right. */
  keys: readonly React.ReactNode[]
  /** Per-row separator override; falls back to the group separator. */
  separator?: React.ReactNode
}

export interface KbdGroupProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Panel heading, e.g. "Keyboard shortcuts". */
  title?: React.ReactNode
  /** Dotmatrix meta on the heading row, e.g. "3 shortcuts". */
  meta?: React.ReactNode
  /** Shortcut rows to render. Takes precedence over `children`. */
  items?: readonly KbdGroupItem[]
  /** Separator passed to rows that do not set their own. */
  separator?: React.ReactNode
  children?: React.ReactNode
}
