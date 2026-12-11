import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  PlayIcon as Play,
  UserIcon as User,
  XIcon as X,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

type DecisionLoopStageState = "done" | "current" | "pending"
type DecisionLoopOutcome = "pass" | "fail" | "pending"

interface DecisionLoopStage {
  label: string
  detail?: string
  state: DecisionLoopStageState
}

const STATE_LABEL: Record<DecisionLoopStageState, string> = {
  done: "DONE",
  current: "CURRENT",
  pending: "PENDING",
}

function StageNode({ state }: { state: DecisionLoopStageState }) {
  return (
    <span
      aria-hidden
      data-state={state}
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        state === "done" && "bg-rx-emerald/10 text-rx-emerald",
        state === "current" && "bg-brand/10 text-brand ring-1 ring-brand",
        state === "pending" && "bg-muted",
      )}
    >
      {state === "done" ? (
        <Check key="done" size={14} weight="light" className="s02-check-pop" />
      ) : state === "current" ? (
        <span className="s02-breathe size-2 rounded-full bg-brand" />
      ) : (
        <span className="size-1.5 rounded-full bg-muted-foreground/60 transition-colors duration-200 ease-[var(--ease-snappy)]" />
      )}
    </span>
  )
}

function DecisionLoop({
  stages,
  title = "Decision loop",
  outcome = "pending",
  evaluateLabel = "Evaluate",
  actionLabel = "Take action",
  humanLabel = "Ask a human",
  className,
}: {
  stages: DecisionLoopStage[]
  title?: string
  outcome?: DecisionLoopOutcome
  evaluateLabel?: string
  actionLabel?: string
  humanLabel?: string
  className?: string
}) {
  const doneCount = stages.filter((stage) => stage.state === "done").length

  return (
    <div
      data-slot="decision-loop"
      data-outcome={outcome}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          <span
            key={doneCount}
            className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
          >
            {doneCount} / {stages.length} DONE
          </span>
        </p>
      </div>

      <div className="relative pr-9">
        <svg
          aria-hidden
          viewBox="0 0 24 100"
          preserveAspectRatio="none"
          className="absolute top-1 right-0 h-[calc(100%-1.75rem)] w-6"
        >
          <path
            d="M16 100 V20 Q16 5 7 5"
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
            opacity={0.55}
          />
          <polygon points="0,5 9,1 9,9" fill="var(--muted-foreground)" opacity={0.7} />
        </svg>

        <ol className="s02-list-in grid" aria-label="Loop stages">
          {stages.map((stage, index) => (
            <li key={`${stage.label}-${index}`} className="flex gap-3">
              <div className="flex flex-col items-center">
                <StageNode state={stage.state} />
                {index < stages.length - 1 ? (
                  <span
                    aria-hidden
                    className={cn(
                      "w-px flex-1 transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      stage.state === "done" ? "bg-brand/40" : "bg-border",
                    )}
                  />
                ) : null}
              </div>
              <div className="flex min-w-0 flex-1 items-start justify-between gap-3 pb-3">
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block truncate text-sm font-normal",
                      stage.state === "pending" ? "text-muted-foreground" : "text-foreground",
                    )}
                  >
                    {stage.label}
                  </span>
                  {stage.detail ? (
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {stage.detail}
                    </span>
                  ) : null}
                </span>
                <Badge
                  variant="secondary"
                  className={cn(
                    "shrink-0 font-dotmatrix text-[0.6rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    stage.state === "done" && "bg-rx-emerald/10 text-rx-emerald",
                    stage.state === "current" && "bg-brand text-brand-foreground",
                    stage.state === "pending" && "text-muted-foreground",
                  )}
                >
                  {STATE_LABEL[stage.state]}
                </Badge>
              </div>
            </li>
          ))}
        </ol>

        <p className="flex items-center justify-end gap-1.5 pt-0.5 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          <ArrowCounterClockwise size={12} weight="light" aria-hidden />
          Loop on fail
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-3.5 py-3">
        <p className="text-sm font-normal text-foreground">{evaluateLabel}</p>
        <div className="ml-auto flex items-center gap-1.5">
          <span
            data-active={outcome === "pass" || undefined}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-dotmatrix text-[0.65rem] whitespace-nowrap transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              outcome === "pass" ? "bg-brand/10 text-brand" : "bg-muted text-muted-foreground",
            )}
          >
            <Check size={12} weight="light" aria-hidden className={outcome === "pass" ? "s02-check-pop" : undefined} />
            PASS
          </span>
          <span
            data-active={outcome === "fail" || undefined}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-dotmatrix text-[0.65rem] whitespace-nowrap transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              outcome === "fail" ? "bg-rx-rose/10 text-rx-rose" : "bg-muted text-muted-foreground",
            )}
          >
            <X size={12} weight="light" aria-hidden className={outcome === "fail" ? "s02-check-pop" : undefined} />
            FAIL
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div
          data-active={outcome === "pass" || undefined}
          data-part="outcome-pass"
          className={cn(
            "flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-[background-color,box-shadow] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            outcome === "pass" ? "bg-brand/10 ring-1 ring-brand/50" : "bg-muted/50",
          )}
        >
          <Play
            size={16}
            weight="light"
            aria-hidden
            className={cn(
              "shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]",
              outcome === "pass" ? "text-brand" : "text-muted-foreground",
            )}
          />
          <span className="min-w-0">
            <span className="block font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
              Pass · Action
            </span>
            <span
              className={cn(
                "block truncate text-xs font-normal",
                outcome === "pass" ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {actionLabel}
            </span>
          </span>
        </div>
        <div
          data-active={outcome === "fail" || undefined}
          data-part="outcome-fail"
          className={cn(
            "flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-[background-color,box-shadow] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            outcome === "fail" ? "bg-rx-amber/10 ring-1 ring-rx-amber/50" : "bg-muted/50",
          )}
        >
          <User
            size={16}
            weight="light"
            aria-hidden
            className={cn(
              "shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]",
              outcome === "fail" ? "text-rx-amber" : "text-muted-foreground",
            )}
          />
          <span className="min-w-0">
            <span className="block font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
              Fail · Human
            </span>
            <span
              className={cn(
                "block truncate text-xs font-normal",
                outcome === "fail" ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {humanLabel}
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

export { DecisionLoop }
export type { DecisionLoopOutcome, DecisionLoopStage, DecisionLoopStageState }
