import type * as React from "react"

export interface LoadMoreProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Fired on activation. Takes precedence over the inherited onClick. */
  onLoadMore?: React.MouseEventHandler<HTMLButtonElement>
  loading?: boolean
  /** When false an end-of-results status renders instead of the button. */
  hasMore?: boolean
  label?: React.ReactNode
  loadingLabel?: React.ReactNode
  /** Set to null to render nothing when hasMore is false. */
  endLabel?: React.ReactNode
}
