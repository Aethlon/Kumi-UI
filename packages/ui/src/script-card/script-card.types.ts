export type ScriptCardStatus = "draft" | "review" | "ready" | "shooting"

export interface ScriptLine {
  speaker?: string
  line: string
  /** Parenthetical direction, e.g. "(whispering)". */
  direction?: string
}

export interface ScriptCardProps {
  /** Scene heading in screenplay slugline form, e.g. "INT. STUDIO — NIGHT". */
  sceneHeading: string
  lines: ScriptLine[]
  /** Runtime label in mono data, e.g. "02:40". */
  runtime?: string
  status?: ScriptCardStatus
  /** Number of planned shots in the scene. */
  shotCount?: number
  actionLabel?: string
  onAction?: () => void
  className?: string
}
