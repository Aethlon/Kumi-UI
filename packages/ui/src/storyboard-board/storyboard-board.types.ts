import type * as React from "react"

export type StoryboardShotTone = "sky" | "emerald" | "amber" | "violet" | "plain"

export interface StoryboardShot {
  id: string
  title: string
  description?: string
  /** Camera framing label, e.g. "Wide" or "Close-up". */
  camera?: string
  /** Duration label in mono data, e.g. "0:04". */
  duration?: string
  durationSeconds?: number
  tone?: StoryboardShotTone
}

export interface StoryboardBoardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  title?: string
  /** Controlled shots. When omitted, the board manages `defaultShots`. */
  shots?: StoryboardShot[]
  defaultShots?: StoryboardShot[]
  onShotsChange?: (shots: StoryboardShot[]) => void
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelectShot?: (shot: StoryboardShot) => void
  /** Fired with the newly appended shot when the dashed cell is used. */
  onAddShot?: (shot: StoryboardShot) => void
  /** Hide the dashed add-shot cell. */
  hideAddShot?: boolean
}
