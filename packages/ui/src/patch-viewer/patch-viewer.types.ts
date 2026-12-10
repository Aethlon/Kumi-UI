export type PatchViewerStatus = "ready" | "applying" | "applied" | "failed"

export interface PatchViewerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onCopy">{
  /** Raw patch text (`diff --git`, `index`, `---`/`+++`, `@@` hunks). */
  patch: string
  title?: string
  /** Controlled apply status. */
  status?: PatchViewerStatus
  defaultStatus?: PatchViewerStatus
  /** Apply handler; may return a promise. Rejection (or throw) lands in `failed`. */
  onApply?: () => void | Promise<void>
  onCopy?: (patch: string) => void
  showCopy?: boolean
  /** Wrap long lines instead of scrolling internally. */
  wrap?: boolean
}
