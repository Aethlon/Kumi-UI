import type * as React from "react"

export interface InfiniteNavProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onLoadMore"> {
  /** Called when the sentinel approaches the viewport, or the button is clicked. */
  onLoadMore?: () => void | Promise<unknown>
  /** When false the end label renders and loading stops. */
  hasMore?: boolean
  loading?: boolean
  /** IntersectionObserver rootMargin (preload distance). Defaults to "200px". */
  rootMargin?: string
  label?: React.ReactNode
  loadingLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** Hide the manual fallback button (sentinel-only in real browsers). */
  showButton?: boolean
}
