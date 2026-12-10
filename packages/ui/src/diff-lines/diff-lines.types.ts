export type DiffLineKind = "add" | "del" | "ctx" | "hunk"

/** One rendered diff row. */
export interface DiffLine {
  kind: DiffLineKind
  text: string
  oldNo?: number | null
  newNo?: number | null
}

export interface DiffLinesProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Structured rows to render. Parsing raw diff text is the caller's job (see `unified-diff`). */
  lines: DiffLine[]
  /** Show the inline old/new number gutter. */
  showGutter?: boolean
  /** Wrap long lines instead of scrolling the block internally. */
  wrap?: boolean
  /** Index of the row to highlight as selected. */
  selectedIndex?: number
  /** Fired when a non-hunk row is clicked. Rows stay non-focusable code. */
  onRowClick?: (line: DiffLine, index: number) => void
  children?: React.ReactNode
}
