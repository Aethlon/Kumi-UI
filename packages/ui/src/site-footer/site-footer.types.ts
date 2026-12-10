import type * as React from "react"

export interface SiteFooterLink {
  id: string
  label: React.ReactNode
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href: string
  active?: boolean
  external?: boolean
  disabled?: boolean
}

export interface SiteFooterColumn {
  id: string
  /** Column heading, rendered in dotmatrix uppercase. */
  label: React.ReactNode
  links: SiteFooterLink[]
}

export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand slot. Wins over the `brandLabel`/`brandMark` composite. */
  brand?: React.ReactNode
  /** Brand label text for the built-in composite brand anchor. */
  brandLabel?: React.ReactNode
  /** Secondary line under the brand label (dotmatrix meta). */
  brandMeta?: React.ReactNode
  /** Mark shown before the brand label in the composite anchor. */
  brandMark?: React.ReactNode
  /** Destination for the composite brand anchor. */
  brandHref?: string
  /** Short brand description under the brand slot. */
  description?: React.ReactNode
  /** Dotmatrix meta under the description (for example a build stamp). */
  meta?: React.ReactNode
  /** Link columns in the main area. */
  columns?: SiteFooterColumn[]
  /** Legal links row (privacy, terms…). */
  legalItems?: SiteFooterLink[]
  /** Copyright line in the legal row. */
  copyright?: React.ReactNode
  /** Trailing slot in the legal row (status badge, region note…). */
  actions?: React.ReactNode
  /** Called when a column or legal link is clicked (`preventDefault()` to intercept). */
  onNavigate?: (
    link: SiteFooterLink,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => void
  /** Replaces the columns area entirely. */
  children?: React.ReactNode
}
