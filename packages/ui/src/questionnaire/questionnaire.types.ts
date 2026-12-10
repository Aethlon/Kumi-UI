import type * as React from "react"

export type QuestionnaireQuestionType = "single" | "text" | "rating"

export interface QuestionnaireOption {
  value: string
  label: string
}

export interface QuestionnaireQuestion {
  id: string
  label: string
  description?: string
  type: QuestionnaireQuestionType
  /** Radio options for `single` questions. */
  options?: QuestionnaireOption[]
  /** Answer required to continue. Defaults to true. */
  required?: boolean
  /** Placeholder for `text` questions. */
  placeholder?: string
  /** Lowest rating value. Defaults to 1. */
  min?: number
  /** Highest rating value. Defaults to 5. */
  max?: number
}

export type QuestionnaireAnswers = Record<string, string>

export interface QuestionnaireProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "onSubmit"> {
  questions: QuestionnaireQuestion[]
  title?: string
  description?: string
  submitLabel?: string
  nextLabel?: string
  backLabel?: string
  onSubmit?: (answers: QuestionnaireAnswers) => void
  children?: React.ReactNode
}
