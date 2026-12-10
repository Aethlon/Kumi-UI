import type * as React from "react"

export interface LogSearchProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled query. Omit for an uncontrolled field. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** Total matches for the current query; the count hides when undefined. */
  matchCount?: number
  /** 1-based current match index shown in the count. */
  currentMatch?: number
  onNext?: () => void
  onPrev?: () => void
  disabled?: boolean
  inputLabel?: string
}
