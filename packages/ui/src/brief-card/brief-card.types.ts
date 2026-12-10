import type * as React from "react"

export type BriefStatus = "draft" | "ready" | "shared"

export interface BriefCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Brief title. */
  title: React.ReactNode
  /** Context line, e.g. audience or meeting. */
  context?: React.ReactNode
  /** The one headline the reader must take away. */
  headline: React.ReactNode
  /** Supporting points under the headline. */
  points?: React.ReactNode[]
  /** Lifecycle badge. Defaults to "ready". */
  status?: BriefStatus
  /** Dotmatrix meta: author · date · audience. */
  meta?: React.ReactNode
  /** Primary button label. */
  actionLabel?: React.ReactNode
  /** Fired when the primary button is clicked. */
  onOpen?: () => void
}
