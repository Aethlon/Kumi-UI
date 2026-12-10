import type * as React from "react"

export interface AppFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand slot (wordmark, logo, product name). */
  brand?: React.ReactNode
  /** Short supporting line under the brand. */
  description?: React.ReactNode
  /** Status slot rendered opposite the brand (version, health, region). */
  status?: React.ReactNode
  /** Copyright / legal line in the bottom row. */
  copyright?: React.ReactNode
  /** Dotmatrix version string in the bottom row, e.g. "v0.1.0". */
  version?: string
  /** Accessible label for the footer navigation region. @default "Footer" */
  navLabel?: string
  /** Link columns / navigation groups rendered between brand and bottom row. */
  children?: React.ReactNode
}
