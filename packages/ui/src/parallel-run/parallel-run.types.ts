import type * as React from "react"

export type ParallelRunPhase = "planning" | "working" | "writing" | "done" | "stopped"

export type ParallelRunSubStepIcon = "search" | "read" | "retry" | "price" | "gear" | "doc"

export type ParallelRunSubStepTone = "default" | "warning" | "done"

export type ParallelRunSubStepState = "active" | "settled" | "pending"

export interface ParallelRunSubStep {
  /** Stable step identity. */
  id: string
  /** Step label, e.g. `"Searching mid-drive torque tests"`. */
  label: string
  /** Glyph shown before the label. Defaults to a document. */
  icon?: ParallelRunSubStepIcon
  /** Tone override: `warning` renders the rose rate-limit treatment. */
  tone?: ParallelRunSubStepTone
  /**
   * `active` steps blur in and sharpen as they settle; `settled` steps render
   * sharp; `pending` steps render muted. Defaults to `"settled"`.
   */
  state?: ParallelRunSubStepState
}

export interface ParallelRunTask {
  /** Stable task identity. */
  id: string
  /** Task label, e.g. `"Search torque tests"`. */
  label: string
  /** Elapsed display for this task, e.g. `"0.6s"`. Freezes once the task is done. */
  elapsed: string
  /** Nested sub-steps, in order. */
  steps: ParallelRunSubStep[]
  /** Green result line shown once the task completes, e.g. `"3 bikes over 80 Nm"`. */
  result?: string
  /** Whether this agent branch has finished. */
  done?: boolean
}

export interface ParallelRunStats {
  /** Elapsed run time, e.g. `"1.9s"`. */
  time: string
  /** Number of sources consulted so far. */
  sources: number
  /** Tokens spent so far; formatted compactly (`685`, `1.5k`, `16.2k`). */
  tokens: number
}

export interface ParallelRunAnswer {
  /** Answer heading, e.g. `"The Vela Trail fits best:"`. Streamed by the caller. */
  heading?: string
  /** Numbered citation lines under the heading, revealed sequentially. */
  lines: string[]
}

export interface ParallelRunProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "title"> {
  /** Card title. Defaults to `"Research run"`. */
  title?: React.ReactNode
  /** Muted line under the title. Defaults to `"<n> agents in parallel"`. */
  subtitle?: React.ReactNode
  /** The user's prompt, shown as a dotted row at the top of the body panel. */
  prompt?: React.ReactNode
  /** Split note under the prompt. Defaults to `"Split into <n> parallel tasks"`. */
  splitLabel?: string
  /** Parallel agent branches. Empty renders the header and prompt only. */
  tasks: ParallelRunTask[]
  /** Controlled phase pill. Derived from the tasks when omitted. */
  phase?: ParallelRunPhase
  /** Answer block shown under the tasks during writing/done. */
  answer?: ParallelRunAnswer
  /** Footer counters (time, sources, tokens). Only counted up by the caller. */
  stats?: ParallelRunStats
  /** Show the Stop/Reset button. Defaults to true. */
  showStop?: boolean
  /** Fired when the Stop (or Reset, once done) button is pressed. */
  onStop?: () => void
}
