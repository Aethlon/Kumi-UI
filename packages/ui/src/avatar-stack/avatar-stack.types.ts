import type * as React from "react"

export type AvatarStackTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface AvatarStackPerson {
  name: string
  /** 1-2 character fallback shown when `src` is missing or fails to load. */
  initials: string
  src?: string
  /** Fallback tint when no image is shown. */
  tone?: AvatarStackTone
}

export interface AvatarStackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** People to render, overlapped with a negative-space rhythm. */
  people?: AvatarStackPerson[]
  /** Maximum visible avatars before folding the rest into a `+N` count. */
  max?: number
  /**
   * Explicit hidden count (for example the total roster minus the preview
   * list). When omitted in `people` mode it is derived from `people.length - max`.
   */
  overflowCount?: number
  /** Avatar size forwarded to the Avatar primitive. */
  size?: "sm" | "default" | "lg"
  /** Accessible group label. */
  label?: string
  /** Custom avatar content when `people` is not used. */
  children?: React.ReactNode
}
