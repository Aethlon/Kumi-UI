import type * as React from "react"

export type StatBandTrend = "up" | "down" | "flat"
export type StatBandColumns = "2" | "3" | "4"

export interface StatBandEntry {
  id?: string
  label: string
  value: React.ReactNode
  suffix?: string
  delta?: string
  trend?: StatBandTrend
  hint?: string
}

export interface StatBandProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title" | "onSelect">{
  eyebrow?: string
  title?: React.ReactNode
  meta?: string
  /** Data-driven stats. Rendered when `children` is empty. */
  stats?: StatBandEntry[]
  columns?: StatBandColumns
  selectedId?: string | null
  /** When supplied, stats become buttons reporting their id. */
  onSelect?: (id: string) => void
  children?: React.ReactNode
}

export interface StatBandItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label: string
  value: React.ReactNode
  suffix?: string
  delta?: string
  trend?: StatBandTrend
  hint?: string
  active?: boolean
  children?: React.ReactNode
}
