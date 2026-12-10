import type * as React from "react"

export interface SpecimenFrameProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Dotmatrix specimen index shown in the header chip (for example "01"). */
  index?: string
  /** Specimen label shown beside the index. */
  label?: React.ReactNode
  /** Supporting line under the label. */
  description?: React.ReactNode
  /** Dotmatrix telemetry meta pinned to the header's trailing edge. */
  meta?: string
  /** Header trailing controls. */
  actions?: React.ReactNode
  /** Specimen body content. */
  children?: React.ReactNode
}
