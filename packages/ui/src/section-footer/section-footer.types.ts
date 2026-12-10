import type * as React from "react"

export interface SectionFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Primary note line (totals, footnote, hint). */
  note?: React.ReactNode
  /** Dotmatrix telemetry line. */
  meta?: React.ReactNode
  /** Trailing actions (save section, view all, next). */
  actions?: React.ReactNode
  /** Secondary slot rendered below the row (links, source line). */
  children?: React.ReactNode
}
