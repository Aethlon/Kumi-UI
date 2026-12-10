import type * as React from "react"

export interface NextLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "type" | "title"> {
  /** Dotmatrix eyebrow above the label (e.g. "NEXT - ARTICLE 02"). */
  meta?: string
  /** Supporting line under the label. */
  description?: string
  disabled?: boolean
  /** Link label. Defaults to "Next". */
  children?: React.ReactNode
}
