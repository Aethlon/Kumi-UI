import type * as React from "react"

export type LogViewerProLevel = "debug" | "info" | "success" | "warn" | "error"

export interface LogViewerProLine {
  id: string
  time: string
  level: LogViewerProLevel
  text: string
}

export interface LogViewerProProps extends React.HTMLAttributes<HTMLDivElement> {
  lines: LogViewerProLine[]
  title?: string
  /** Controlled visible levels. Empty shows nothing. */
  levels?: LogViewerProLevel[]
  defaultLevels?: LogViewerProLevel[]
  onLevelsChange?: (levels: LogViewerProLevel[]) => void
  /** Controlled word-wrap for long lines. */
  wrap?: boolean
  defaultWrap?: boolean
  onWrapChange?: (wrap: boolean) => void
  emptyText?: string
}
