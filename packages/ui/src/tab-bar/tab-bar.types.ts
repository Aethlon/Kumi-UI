import type * as React from "react"

export interface TabBarItem {
  /** Stable id matched against `value` / `defaultValue`. */
  id: string
  /** Visible label under the icon. */
  label: string
  /** Optional icon node (phosphor light, `currentColor`). */
  icon?: React.ReactNode
  /** When set the item renders as an anchor instead of a button. */
  href?: string
  /** Small dotmatrix count pill rendered after the label. */
  badge?: string | number
  disabled?: boolean
}

export interface TabBarProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: TabBarItem[]
  /** Controlled active item id. */
  value?: string
  /** Initial active item id when uncontrolled. */
  defaultValue?: string
  onValueChange?: (id: string) => void
}
