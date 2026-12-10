export type UnifiedDiffLineKind = "add" | "del" | "ctx" | "hunk"

export interface UnifiedDiffLine {
  kind: UnifiedDiffLineKind
  text: string
  oldNo?: number | null
  newNo?: number | null
}

export interface UnifiedDiffProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Unified diff text (`---`, `+++`, `@@` hunks). Parsed when `lines` is absent. */
  code?: string
  /** Pre-parsed rows. Prefer this when you already have hunks. */
  lines?: UnifiedDiffLine[]
  filename?: string
  /** Wrap long lines instead of scrolling internally. */
  wrap?: boolean
  showGutter?: boolean
}
