import type * as React from "react"

export interface PagerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled current page (1-based). */
  page?: number
  /** Initial page when uncontrolled. */
  defaultPage?: number
  totalPages: number
  onPageChange?: (page: number) => void
  /** Pages shown on each side of the current page. Defaults to 1. */
  siblingCount?: number
  /** Show a dotmatrix "02 / 09" readout beside the pager (hidden under sm). */
  showInfo?: boolean
}
