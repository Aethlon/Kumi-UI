import type * as React from "react"

export interface TabListItem {
  /** Stable id matched against `value` / `defaultValue` and panel ids. */
  id: string
  label: string
  icon?: React.ReactNode
  disabled?: boolean
}

export interface TabListPanel {
  id: string
  content: React.ReactNode
}

export interface TabListProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  items: TabListItem[]
  /** Optional panels keyed by item id; ignored when `children` is set. */
  panels?: TabListPanel[]
  /** Controlled active tab id. */
  value?: string
  /** Initial active tab id when uncontrolled. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** TabsList visual treatment from the Tabs primitive. */
  variant?: "default" | "line"
  /** Custom panels (TabsContent composition) rendered after the list. */
  children?: React.ReactNode
}
