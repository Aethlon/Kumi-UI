export type CodeDiffViewLineKind = "add" | "del" | "ctx" | "hunk"

export interface CodeDiffViewLine {
  kind: CodeDiffViewLineKind
  text: string
  oldNo?: number | null
  newNo?: number | null
}

export type CodeDiffViewMode = "all" | "changes"

export interface CodeDiffViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Unified diff text, parsed when `lines` is absent. */
  code?: string
  /** Structured rows. Prefer this when hunks are already parsed. */
  lines?: CodeDiffViewLine[]
  filename?: string
  /** Initial context mode. */
  defaultMode?: CodeDiffViewMode
  /** Controlled context mode. */
  mode?: CodeDiffViewMode
  onModeChange?: (mode: CodeDiffViewMode) => void
  /** Wrap long lines instead of scrolling internally. */
  wrap?: boolean
  showGutter?: boolean
}
