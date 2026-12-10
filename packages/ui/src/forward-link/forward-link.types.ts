import type * as React from "react"

export interface ForwardLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "type"> {
  /**
   * When set the link navigates; when omitted it renders as a button
   * (use with onClick for in-app "forward" history actions).
   */
  disabled?: boolean
  children?: React.ReactNode
}
