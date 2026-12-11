import * as React from "react"
import {
  CheckIcon as Check,
  PencilSimpleIcon as PencilSimple,
  SkipForwardIcon as SkipForward,
  XIcon as X,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Kbd } from "../kbd/kbd"
import { cn } from "@kumi/utils"

type ReviewRisk = "low" | "medium" | "high"
type ReviewDecisionAction = "approve" | "edit" | "reject" | "skip"

interface ReviewQueueItem {
  id: string
  title: string
  risk: ReviewRisk
  detail?: string
  diff?: string
}

const RISK_RANK: Record<ReviewRisk, number> = { high: 0, medium: 1, low: 2 }

const RISK_LABEL: Record<ReviewRisk, string> = {
  low: "LOW RISK",
  medium: "MEDIUM RISK",
  high: "HIGH RISK",
}

const ACTIONS: {
  action: ReviewDecisionAction
  label: string
  keyHint: string
  key: string
  icon: React.ReactNode
  variant: "default" | "secondary" | "ghost"
}[] = [
  { action: "approve", label: "Approve", keyHint: "A", key: "a", icon: <Check size={14} weight="light" aria-hidden />, variant: "default" },
  { action: "edit", label: "Edit", keyHint: "E", key: "e", icon: <PencilSimple size={14} weight="light" aria-hidden />, variant: "secondary" },
  { action: "reject", label: "Reject", keyHint: "R", key: "r", icon: <X size={14} weight="light" aria-hidden />, variant: "secondary" },
  { action: "skip", label: "Skip", keyHint: "S", key: "s", icon: <SkipForward size={14} weight="light" aria-hidden />, variant: "ghost" },
]

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

/* ReviewCenter — one queued change at a time, highest risk first. Decisions
   advance the queue; A / E / R / S mirror the buttons when not typing. */
function ReviewCenter({
  queue,
  onDecision,
  defaultIndex = 0,
  title = "Review queue",
  className,
}: {
  queue: ReviewQueueItem[]
  onDecision?: (id: string, action: ReviewDecisionAction) => void
  defaultIndex?: number
  title?: string
  className?: string
}) {
  const sorted = React.useMemo(
    () =>
      [...queue].sort(
        (a, b) => RISK_RANK[a.risk] - RISK_RANK[b.risk],
      ),
    [queue],
  )
  const [index, setIndex] = React.useState(() =>
    Math.min(Math.max(0, defaultIndex), Math.max(0, sorted.length - 1)),
  )
  const [lastDecision, setLastDecision] = React.useState<{
    id: string
    action: ReviewDecisionAction
  } | null>(null)

  const current = sorted[index] as ReviewQueueItem | undefined
  const total = sorted.length
  const done = total === 0 || index >= total

  const decide = React.useCallback(
    (action: ReviewDecisionAction) => {
      if (!current) return
      onDecision?.(current.id, action)
      setLastDecision({ id: current.id, action })
      setIndex((value) => Math.min(value + 1, total))
    },
    [current, onDecision, total],
  )

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      if (isTypingTarget(event.target)) return
      const match = ACTIONS.find((entry) => entry.key === event.key.toLowerCase())
      if (match) decide(match.action)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [decide])

  const counter = done
    ? total === 0
      ? "0 / 0"
      : `${total} / ${total}`
    : `${index + 1} / ${total}`

  return (
    <section
      data-slot="review-center"
      aria-label={title}
      data-state={done ? "complete" : "reviewing"}
      data-current-id={current?.id}
      className={cn(
        "flex w-full max-w-xl min-w-0 flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span key={counter} className="s02-pop-in inline-block motion-reduce:animate-none">
            {counter}
          </span>
        </p>
      </div>

      {done ? (
        <div className="s02-reveal flex flex-col gap-1.5 py-2 motion-reduce:animate-none">
          <p className="text-sm font-normal text-foreground">
            {total === 0 ? "Nothing waiting for review." : "Queue clear — every item decided."}
          </p>
          {lastDecision ? (
            <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              LAST · {lastDecision.action.toUpperCase()} / {lastDecision.id}
            </p>
          ) : null}
        </div>
      ) : current ? (
        <div key={current.id} className="s02-reveal flex flex-col gap-3 motion-reduce:animate-none">
          <div className="flex items-start justify-between gap-3">
            <p className="min-w-0 text-sm font-normal text-foreground">{current.title}</p>
            <Badge
              variant={
                current.risk === "high"
                  ? "destructive"
                  : current.risk === "medium"
                    ? "secondary"
                    : "outline"
              }
              className={cn(
                "shrink-0 gap-1 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]",
                current.risk === "high" && "text-rx-rose",
                current.risk === "medium" && "text-rx-amber",
                current.risk === "low" && "text-rx-emerald",
              )}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              {RISK_LABEL[current.risk]}
            </Badge>
          </div>

          {current.detail ? (
            <p className="text-sm font-normal text-muted-foreground">{current.detail}</p>
          ) : null}

          {current.diff ? (
            <pre
              aria-label="Proposed diff"
              className="max-h-44 overflow-auto overscroll-contain rounded-lg bg-muted/60 p-3 font-dotmatrix text-xs whitespace-pre text-foreground"
            >
              {current.diff}
            </pre>
          ) : null}

          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {current.id}
          </p>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center" role="group" aria-label="Review actions">
            {ACTIONS.map((entry) => (
              <Button
                key={entry.action}
                variant={entry.variant}
                size="sm"
                onClick={() => decide(entry.action)}
                className="min-h-11 flex-1 gap-1.5 active:scale-[0.98] sm:min-h-8"
                aria-keyshortcuts={entry.keyHint}
              >
                {entry.icon}
                {entry.label}
                <Kbd aria-hidden className="hidden sm:inline-flex">{entry.keyHint}</Kbd>
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}

export { ReviewCenter }
export type { ReviewDecisionAction, ReviewQueueItem, ReviewRisk }
