export type SceneCardStatus = "planned" | "in-progress" | "complete" | "blocked"

export type SceneTimeOfDay = "day" | "night" | "dawn" | "dusk"

export interface SceneCharacter {
  name: string
  initials: string
  /** Optional portrait shown above the initials fallback. */
  image?: string
}

export interface SceneCardProps {
  /** Location label, e.g. "INT. TRAIN CARRIAGE". */
  location: string
  /** Time label in mono data, e.g. "08:42 — MORNING". */
  timeLabel: string
  /** Scene number label, e.g. "SCENE 04". */
  sceneLabel?: string
  timeOfDay?: SceneTimeOfDay
  description?: string
  characters?: SceneCharacter[]
  status?: SceneCardStatus
  /** Completion, 0–100. */
  progress?: number
  actionLabel?: string
  onAction?: () => void
  className?: string
}
