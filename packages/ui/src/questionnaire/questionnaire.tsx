import * as React from "react"
import {
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  CircleCheckIcon as CheckCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { questionnaireVariants, type QuestionnaireVariantProps } from "./questionnaire.variants"
import type {
  QuestionnaireAnswers,
  QuestionnaireProps,
  QuestionnaireQuestion,
} from "./questionnaire.types"

function displayAnswer(question: QuestionnaireQuestion, answers: QuestionnaireAnswers) {
  const raw = answers[question.id] ?? ""
  if (!raw) return "No answer"
  if (question.type === "single") {
    return question.options?.find((option) => option.value === raw)?.label ?? raw
  }
  if (question.type === "rating") {
    return `${raw} / ${question.max ?? 5}`
  }
  return raw
}

function Questionnaire({
  questions,
  title,
  description,
  submitLabel = "Submit answers",
  nextLabel = "Next",
  backLabel = "Back",
  onSubmit,
  variant,
  className,
  children,
  ...props
}: QuestionnaireProps & QuestionnaireVariantProps) {
  const [step, setStep] = React.useState(0)
  const [answers, setAnswers] = React.useState<QuestionnaireAnswers>({})
  const [error, setError] = React.useState<string | null>(null)
  const [submitted, setSubmitted] = React.useState(false)
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")

  const question = questions[Math.min(step, Math.max(questions.length - 1, 0))]
  const isLast = step >= questions.length - 1
  const progress = questions.length > 0 ? Math.round(((step + 1) / questions.length) * 100) : 0

  function setAnswer(id: string, value: string) {
    setAnswers((current) => ({ ...current, [id]: value }))
    setError(null)
  }

  function validate(): boolean {
    if (!question) return false
    const required = question.required !== false
    const value = (answers[question.id] ?? "").trim()
    if (required && !value) {
      setError("Please answer this question to continue.")
      return false
    }
    setError(null)
    return true
  }

  function advance() {
    if (!validate()) return
    if (isLast) {
      setSubmitted(true)
      onSubmit?.({ ...answers })
    } else {
      setStep((current) => current + 1)
    }
  }

  function restart() {
    setStep(0)
    setAnswers({})
    setError(null)
    setSubmitted(false)
  }

  if (questions.length === 0) {
    return (
      <div
        data-slot="questionnaire"
        className={cn(questionnaireVariants({ variant }), className)}
        {...props}
      >
        <p className="text-sm font-normal text-muted-foreground">No questions configured.</p>
      </div>
    )
  }

  if (submitted) {
    return (
      <div
        data-slot="questionnaire"
        data-state="complete"
        className={cn(questionnaireVariants({ variant }), className)}
        {...props}
      >
        <div data-slot="questionnaire-summary" className="s02-list-in flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle size={20} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            <p className="text-base font-normal text-foreground">Thanks — your answers are in</p>
          </div>
          <dl className="flex flex-col gap-2">
            {questions.map((entry) => (
              <div
                key={entry.id}
                className="flex min-w-0 items-baseline justify-between gap-3 border-b border-border/25 pb-2"
              >
                <dt className="min-w-0 truncate text-sm font-normal text-muted-foreground">
                  {entry.label}
                </dt>
                <dd className="shrink-0 text-sm font-normal text-foreground">
                  {displayAnswer(entry, answers)}
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <Button type="button" variant="ghost" size="sm" onClick={restart}>
              Start again
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const errorId = `${uid}-error-${question.id}`
  const descriptionId = `${uid}-desc-${question.id}`

  return (
    <form
      data-slot="questionnaire"
      data-state="in-progress"
      noValidate
      className={cn(questionnaireVariants({ variant }), className)}
      onSubmit={(event) => {
        event.preventDefault()
        advance()
      }}
      {...(props as React.FormHTMLAttributes<HTMLFormElement>)}
    >
      {title || description ? (
        <div className="flex flex-col gap-0.5">
          {title ? (
            <p className="text-base font-normal tracking-tight text-foreground">{title}</p>
          ) : null}
          {description ? (
            <p className="text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Question {step + 1} of {questions.length}
          </span>
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <span key={progress} className="s02-list-in inline-block">
              <span>{progress}%</span>
            </span>
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Questionnaire progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <fieldset key={question.id} className="s02-list-in flex min-w-0 flex-col gap-2.5">
        <legend className="text-sm font-normal text-foreground">{question.label}</legend>
        {question.description ? (
          <p id={descriptionId} className="-mt-1 text-xs font-normal text-muted-foreground">
            {question.description}
          </p>
        ) : null}

        {question.type === "single" ? (
          <div className="flex flex-col gap-1.5">
            {(question.options ?? []).map((option) => {
              const selected = answers[question.id] === option.value
              return (
                <label
                  key={option.value}
                  data-option-value={option.value}
                  data-selected={selected || undefined}
                  className={cn(
                    "flex min-h-11 cursor-pointer touch-manipulation items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm font-normal transition-[background-color,border-color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:ring-3 focus-within:ring-ring/50 active:scale-[0.99]",
                    selected
                      ? "border-brand bg-accent text-foreground ring-1 ring-brand/40"
                      : "border-border/35 text-foreground hover:bg-accent/60 active:bg-accent/60",
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-${question.id}`}
                    value={option.value}
                    checked={selected}
                    onChange={() => setAnswer(question.id, option.value)}
                    className="size-4 shrink-0 accent-[var(--brand)] focus-visible:ring-3 focus-visible:ring-ring/50"
                  />
                  <span className="min-w-0 flex-1">{option.label}</span>
                </label>
              )
            })}
          </div>
        ) : null}

        {question.type === "rating" ? (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={question.label}>
            {Array.from(
              { length: (question.max ?? 5) - (question.min ?? 1) + 1 },
              (_, offset) => (question.min ?? 1) + offset,
            ).map((value) => {
              const selected = answers[question.id] === String(value)
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  data-rating-value={value}
                  onClick={() => setAnswer(question.id, String(value))}
                  className={cn(
                    "grid size-9 touch-manipulation place-items-center rounded-lg font-dotmatrix text-sm outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] pointer-coarse:min-h-11 pointer-coarse:min-w-11",
                    selected
                      ? "bg-brand text-brand-foreground"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground active:bg-muted",
                  )}
                >
                  {value}
                </button>
              )
            })}
          </div>
        ) : null}

        {question.type === "text" ? (
          <Input
            id={`${uid}-${question.id}`}
            value={answers[question.id] ?? ""}
            onChange={(event) => setAnswer(question.id, event.target.value)}
            placeholder={question.placeholder}
            aria-label={question.label}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [error ? errorId : null, question.description ? descriptionId : null]
                .filter(Boolean)
                .join(" ") || undefined
            }
          />
        ) : null}
      </fieldset>

      {error ? (
        <p id={errorId} role="alert" className="s02-pop-in text-xs font-normal text-destructive">
          {error}
        </p>
      ) : null}

      {children}

      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={step === 0}
          onClick={() => {
            setError(null)
            setStep((current) => Math.max(current - 1, 0))
          }}
          className="gap-1"
        >
          <ArrowLeft size={14} weight="light" aria-hidden data-icon="inline-start" />
          {backLabel}
        </Button>
        <Button type="submit" size="sm" className="gap-1">
          {isLast ? submitLabel : nextLabel}
          <ArrowRight size={14} weight="light" aria-hidden data-icon="inline-end" />
        </Button>
      </div>
    </form>
  )
}

export { Questionnaire }
