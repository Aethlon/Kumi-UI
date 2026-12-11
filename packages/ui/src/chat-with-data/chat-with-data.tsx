import * as React from "react"
import { ChartLineIcon as ChartLine, SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import {
  chatWithDataVariants,
  type ChatWithDataVariantProps,
} from "./chat-with-data.variants"
import type {
  ChatDataRow,
  ChatDataTurn,
  ChatWithDataProps,
} from "./chat-with-data.types"

const BAR_TONES = [
  "bg-rx-sky",
  "bg-rx-emerald",
  "bg-rx-violet",
  "bg-rx-cyan",
  "bg-rx-amber",
] as const

function defaultAnswerFor(
  question: string,
): Pick<ChatDataTurn, "answer" | "rows" | "confidence"> {
  const lower = question.toLowerCase()
  if (lower.includes("revenue") || lower.includes("sales")) {
    return {
      answer: "Revenue grew every quarter, with Q4 the strongest period in the dataset.",
      rows: [
        { label: "Q1", value: 3.1, unit: "M" },
        { label: "Q2", value: 3.8, unit: "M" },
        { label: "Q3", value: 4.0, unit: "M" },
        { label: "Q4", value: 4.2, unit: "M" },
      ],
      confidence: 0.94,
    }
  }
  if (lower.includes("churn")) {
    return {
      answer: "Churn is concentrated in the starter segment; higher tiers are stable.",
      rows: [
        { label: "Starter", value: 4.1, unit: "%" },
        { label: "Growth", value: 1.8, unit: "%" },
        { label: "Enterprise", value: 0.6, unit: "%" },
      ],
      confidence: 0.88,
    }
  }
  if (lower.includes("user")) {
    return {
      answer: "Active users rose steadily, with the largest jump in March.",
      rows: [
        { label: "Jan", value: 18200 },
        { label: "Feb", value: 20400 },
        { label: "Mar", value: 24900 },
        { label: "Apr", value: 28410 },
      ],
      confidence: 0.91,
    }
  }
  return {
    answer: "The primary segment accounts for most of the total in this dataset.",
    rows: [
      { label: "Primary", value: 64, unit: "%" },
      { label: "Secondary", value: 27, unit: "%" },
      { label: "Other", value: 9, unit: "%" },
    ],
    confidence: 0.82,
  }
}

function ChartRows({ rows }: { rows: ChatDataRow[] }) {
  const max = Math.max(...rows.map((row) => row.value), 1)
  const [grown, setGrown] = React.useState(false)

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => setGrown(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <div data-slot="chat-data-rows" className="mt-2 flex flex-col gap-1.5">
      {rows.map((row, index) => (
        <div key={`${row.label}-${index}`} className="flex min-w-0 items-center gap-2">
          <span className="w-20 shrink-0 truncate text-xs font-normal text-muted-foreground">
            {row.label}
          </span>
          <span
            aria-hidden
            className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
          >
            <span
              data-slot="chat-data-bar"
              className={cn(
                "block h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                BAR_TONES[index % BAR_TONES.length],
              )}
              style={{
                width: grown ? `${Math.max(3, (row.value / max) * 100)}%` : "0%",
                transitionDelay: `${Math.min(index * 40, 240)}ms`,
              }}
            />
          </span>
          <span className="w-16 shrink-0 text-right font-dotmatrix text-xs text-foreground tabular-nums">
            {row.value.toLocaleString("en-US")}
            {row.unit ? <span className="text-muted-foreground"> {row.unit}</span> : null}
          </span>
        </div>
      ))}
    </div>
  )
}

function ChatWithData({
  className,
  variant,
  size,
  heading = "Ask your data",
  datasetLabel,
  turns,
  defaultTurns,
  placeholder = "Ask a question about this data…",
  onAsk,
  answerFor,
  ...props
}: ChatWithDataProps & ChatWithDataVariantProps) {
  const [internalTurns, setInternalTurns] = React.useState<ChatDataTurn[]>(
    defaultTurns ?? [],
  )
  const [question, setQuestion] = React.useState("")
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const currentTurns = turns ?? internalTurns

  React.useEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [currentTurns.length])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = question.trim()
    if (!trimmed) return
    onAsk?.(trimmed)
    if (turns === undefined) {
      const result = answerFor ? answerFor(trimmed) : defaultAnswerFor(trimmed)
      setInternalTurns((current) => [
        ...current,
        { id: `turn-${current.length + 1}`, question: trimmed, ...result },
      ])
    }
    setQuestion("")
  }

  return (
    <div
      data-slot="chat-with-data"
      className={cn(chatWithDataVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-rx-sky"
        >
          <ChartLine size={16} weight="light" />
        </span>
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
          {heading}
        </h3>
        {datasetLabel ? (
          <Badge
            variant="secondary"
            className="shrink-0 font-dotmatrix text-[0.65rem] lowercase"
          >
            {datasetLabel}
          </Badge>
        ) : null}
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-label="Data conversation"
        aria-live="polite"
        className="mt-3 flex max-h-80 flex-col gap-3 overflow-y-auto overscroll-contain pr-1"
      >
        {currentTurns.length === 0 ? (
          <p className="text-sm font-normal text-muted-foreground">
            Ask a question and the answer will include supporting rows.
          </p>
        ) : (
          currentTurns.map((turn) => (
            <div
              key={turn.id}
              data-slot="chat-data-turn"
              className="s02-overlay-in flex flex-col gap-2"
            >
              <p className="max-w-[85%] self-end rounded-lg bg-muted px-3 py-2 text-sm font-normal break-words text-foreground">
                {turn.question}
              </p>
              <div className="max-w-full rounded-lg border border-border/35 bg-background px-3 py-2">
                <p className="text-sm font-normal break-words text-foreground">
                  {turn.answer}
                </p>
                {turn.rows && turn.rows.length > 0 ? <ChartRows rows={turn.rows} /> : null}
                {turn.confidence !== undefined ? (
                  <p className="mt-2">
                    <Badge
                      variant="secondary"
                      className="font-dotmatrix text-[0.65rem] tabular-nums"
                    >
                      {Math.round(turn.confidence * 100)}% conf
                    </Badge>
                  </p>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <Input
          aria-label="Ask a question about the data"
          placeholder={placeholder}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="min-h-11 min-w-0 flex-1 sm:min-h-9"
        />
        <Button
          type="submit"
          disabled={!question.trim()}
          className="min-h-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
        >
          <Sparkle size={14} weight="light" aria-hidden data-icon="inline-start" />
          Ask
        </Button>
      </form>
    </div>
  )
}

export { ChatWithData }
