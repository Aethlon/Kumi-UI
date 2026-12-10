export interface SplitDiffProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Previous file contents. Diffed against `newCode` with a small LCS line diff. */
  oldCode: string
  /** Next file contents. */
  newCode: string
  filename?: string
  /** Wrap long lines instead of scrolling each pane internally. */
  wrap?: boolean
  showGutter?: boolean
}
