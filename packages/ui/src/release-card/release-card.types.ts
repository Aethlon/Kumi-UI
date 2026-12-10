import type * as React from "react"

export type ReleaseChannel = "stable" | "beta" | "nightly"

export type ReleaseStatus = "latest" | "outdated" | "draft"

export interface ReleaseCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card heading, e.g. the product name. Defaults to "Release". */
  title?: string
  /** Release version, rendered in dotmatrix, e.g. "v2.4.1". */
  version: string
  /** Release channel badge. Defaults to "stable". */
  channel?: ReleaseChannel
  /** Release status badge. Defaults to "latest" on stable, "outdated" otherwise is caller-controlled via this prop. */
  status?: ReleaseStatus
  /** Release date/time label, dotmatrix, e.g. "Dec 10, 2026". */
  releasedAt?: string
  /** Short highlight bullets under the meta line. */
  highlights?: string[]
  /** Release notes link target. */
  notesHref?: string
  /** Release notes link label. Defaults to "Release notes". */
  notesLabel?: string
  /** Footer content under the highlights. */
  children?: React.ReactNode
}
