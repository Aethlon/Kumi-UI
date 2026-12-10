import type * as React from "react"

export type RegionLandmarkElement = "section" | "article" | "aside" | "nav" | "main"

export interface RegionLandmarkProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  /** Landmark element to render. Defaults to a labelled `section`. */
  as?: RegionLandmarkElement
  /** Accessible name; prefer `title` (wired via aria-labelledby) over this. */
  label?: string
  eyebrow?: string
  title?: React.ReactNode
  headingLevel?: 2 | 3
  description?: React.ReactNode
  /** Icon node rendered in a bordered tile before the eyebrow. */
  icon?: React.ReactNode
  actions?: React.ReactNode
  footer?: React.ReactNode
  children?: React.ReactNode
}
