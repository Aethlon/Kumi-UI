import type * as React from "react"

export type LogFilterBarLevel = "debug" | "info" | "success" | "warn" | "error"

export interface LogFilterBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Levels currently shown. Pure toggle state: empty means none shown. */
  selectedLevels: LogFilterBarLevel[]
  onSelectedLevelsChange?: (levels: LogFilterBarLevel[]) => void
  /** Levels offered as chips, in display order. */
  availableLevels?: LogFilterBarLevel[]
  /** Per-level line counts shown inside the chips. */
  counts?: Partial<Record<LogFilterBarLevel, number>>
  /** Controlled search text. The search field renders only with onQueryChange. */
  query?: string
  onQueryChange?: (query: string) => void
  searchPlaceholder?: string
}
