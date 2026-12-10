import type * as React from "react"

export interface ChatDataRow {
  /** Row label for the mini chart. */
  label: string
  /** Row value; bar widths scale to the largest value in the turn. */
  value: number
  /** Unit printed after the value, e.g. `"M"` or `"%"`. */
  unit?: string
}

export interface ChatDataTurn {
  /** Stable turn id. */
  id: string
  /** The user's question. */
  question: string
  /** The answer text. */
  answer: string
  /** Optional mini chart rows supporting the answer. */
  rows?: ChatDataRow[]
  /** Answer confidence 0–1, shown as a dotmatrix percent. */
  confidence?: number
}

export interface ChatWithDataProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /** Panel heading. Defaults to "Ask your data". */
  heading?: string
  /** Dataset label shown as a dotmatrix badge, e.g. `"sales_q4"`. */
  datasetLabel?: string
  /** Controlled turns. Omit to manage turns internally. */
  turns?: ChatDataTurn[]
  /** Initial turns for uncontrolled use. */
  defaultTurns?: ChatDataTurn[]
  /** Placeholder for the question input. */
  placeholder?: string
  /** Called with the trimmed question on submit. */
  onAsk?: (question: string) => void
  /** Custom responder for uncontrolled turns; defaults to a local mock. */
  answerFor?: (
    question: string,
  ) => Pick<ChatDataTurn, "answer" | "rows" | "confidence">
}
