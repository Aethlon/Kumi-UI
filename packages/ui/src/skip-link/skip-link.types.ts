import type * as React from "react"

export interface SkipLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Link label. @default "Skip to main content" */
  children?: React.ReactNode
}
