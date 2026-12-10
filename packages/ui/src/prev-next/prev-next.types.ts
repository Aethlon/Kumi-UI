import type * as React from "react"

export interface PrevNextLink {
  label?: string
  href?: string
  disabled?: boolean
  onClick?: React.MouseEventHandler<HTMLElement>
}

export interface PrevNextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  prev?: PrevNextLink | false
  next?: PrevNextLink | false
  /** Convenience handlers merged with each link's own onClick. */
  onPrev?: React.MouseEventHandler<HTMLElement>
  onNext?: React.MouseEventHandler<HTMLElement>
}
