import type * as React from "react"

export interface BackLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "type"> {
  /**
   * When set the link navigates; when omitted it renders as a button
   * (use with onClick for in-app "previous view" actions).
   */
  disabled?: boolean
  children?: React.ReactNode
}
