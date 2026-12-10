import type * as React from "react"

export interface AppHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand slot (logo + name). Falls back to `title`/`subtitle` when omitted. */
  brand?: React.ReactNode
  /** Plain-text brand wordmark rendered when `brand` is omitted. */
  title?: string
  /** Secondary line under the wordmark (rendered on `sm` and up). */
  subtitle?: string
  /** Primary navigation slot; hidden below `md` so the bar never overflows. */
  nav?: React.ReactNode
  /** Accessible name for the nav landmark. */
  navLabel?: string
  /** Search slot rendered between the nav and the actions (hidden below `sm`). */
  search?: React.ReactNode
  /** Trailing actions slot (notifications, avatar, CTA). */
  actions?: React.ReactNode
  /** Telemetry/meta slot (status, environment, counters) shown on `lg` and up. */
  meta?: React.ReactNode
  /** Center content used when no `nav` slot is provided. */
  children?: React.ReactNode
}

export interface AppHeaderNavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Active page state: muted pill fill and `aria-current="page"` (unless overridden). */
  active?: boolean
}

export interface AppHeaderSearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Class applied to the search wrapper (the adorned `role="search"` box). */
  className?: string
}

export type AppHeaderBrandProps = React.HTMLAttributes<HTMLDivElement>
export type AppHeaderNavProps = React.HTMLAttributes<HTMLElement>
export type AppHeaderActionsProps = React.HTMLAttributes<HTMLDivElement>
export type AppHeaderMetaProps = React.HTMLAttributes<HTMLDivElement>
