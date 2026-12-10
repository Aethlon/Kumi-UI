export type DiffGutterLineKind = "add" | "del" | "ctx" | "hunk"

/** One gutter row. `value` is the primary number; `secondary` renders a second column in dual mode. */
export interface DiffGutterEntry {
  value?: number | null
  secondary?: number | null
  kind?: DiffGutterLineKind
}

export interface DiffGutterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Structured rows. Takes precedence over `startLine`/`count`. */
  entries?: DiffGutterEntry[]
  /** First line number when generating rows from `count`. */
  startLine?: number
  /** Number of generated rows when `entries` is absent. */
  count?: number
  /** `"dual"` shows old/new columns. Auto-detected from `secondary` when omitted. */
  mode?: "single" | "dual"
  /** Line number to highlight (matches `value` or `secondary`). */
  currentLine?: number
  children?: React.ReactNode
}
