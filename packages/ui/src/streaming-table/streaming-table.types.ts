import type * as React from "react"

export interface StreamingTableColumn {
  /** Row key this column reads. */
  key: string
  /** Header content. */
  label: React.ReactNode
  /** Cell alignment. Defaults to `left`. */
  align?: "left" | "center" | "right"
}

export interface StreamingTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Column definitions in display order. */
  columns: StreamingTableColumn[]
  /** Controlled rows; append a row to stream the table. */
  rows: Record<string, React.ReactNode>[]
  /** Optional table caption. */
  caption?: string
  /** Text shown when there are no rows. */
  emptyLabel?: string
  /** Highlight the newest row and trail a streaming caret in its last cell. */
  streaming?: boolean
}
