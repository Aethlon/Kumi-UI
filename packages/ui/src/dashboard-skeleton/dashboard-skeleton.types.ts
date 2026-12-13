import type * as React from "react"

export interface DashboardSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of KPI stat cards in the top row. Defaults to 4. */
  stats?: number
  /** Number of large chart cards in the middle row. Defaults to 2. */
  charts?: number
  /** Sidebar rail (desktop only; hidden below `lg`). Defaults to true. */
  sidebar?: boolean
  /** Sidebar navigation rows. Defaults to 6. */
  navItems?: number
  /** Accessible loading label. Defaults to `"Loading dashboard"`. */
  ariaLabel?: string
}
