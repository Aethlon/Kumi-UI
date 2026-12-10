import type * as React from "react"

export interface ChainOfThoughtStep {
  id: string
  title: string
  /** The thought body revealed when the step expands. */
  thought: string
  /** Step duration in milliseconds, printed in dot-matrix. */
  durationMs: number
  /** 0–100 confidence for this step, shown when expanded. */
  confidence?: number
  toolRefs?: string[]
  /** Marks a forked/alternative branch of reasoning. */
  branched?: boolean
}

export interface ChainOfThoughtViewProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: ChainOfThoughtStep[]
  title?: string
  summary?: string
  defaultOpenIds?: string[]
  openIds?: string[]
  onToggleStep?: (step: ChainOfThoughtStep, open: boolean) => void
}
