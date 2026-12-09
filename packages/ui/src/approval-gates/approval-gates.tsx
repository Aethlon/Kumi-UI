import * as React from "react"
import {
  ArrowCounterClockwise,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  PencilSimple,
  ShieldCheck,
  X,
} from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

interface ApprovalGateItem {
  id: string
  tool: string
  action: string
  args: string
  agent?: string
  risk?: "low" | "medium" | "high"
  holdsSteps?: number
  beforeThis?: string[]
  touches?: string[]
}

interface ApprovalGateDecision {
  id: string
  agent: string
  action: string
  decision: "approved" | "rejected" | "edited"
  time: string
  args?: string
}

interface ApprovalGatesLabels {
  title?: string
  waiting?: string
  decided?: string
  run?: string
  nothingWaits?: string
  nothingWaitsDetail?: string
  fullContext?: string
  lessContext?: string
  approve?: string
  reject?: string
  modify?: string
  saveAndApprove?: string
  replay?: string
}

const EMPTY_DECIDED: ApprovalGateDecision[] = []

function ApprovalGates({
  gates: initialGates,
  decided: initialDecided = EMPTY_DECIDED,
  title = "Approvals",
  subtitle,
  showTelemetry = true,
  labels,
  onResolve,
  onUndo,
  className,
}: {
  gates: ApprovalGateItem[]
  decided?: ApprovalGateDecision[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  labels?: ApprovalGatesLabels
  onResolve?: (
    id: string,
    decision: "approved" | "rejected" | "edited",
    editedArgs?: string,
  ) => void
  onUndo?: (id: string) => void
  className?: string
}) {
  const [gates, setGates] = React.useState(initialGates)
  const [cursor, setCursor] = React.useState(0)
  const [history, setHistory] = React.useState<ApprovalGateDecision[]>(initialDecided)
  const [editing, setEditing] = React.useState(false)
  const [showContext, setShowContext] = React.useState(false)
  const [expandedHistoryId, setExpandedHistoryId] = React.useState<string | null>(null)
  const [draftArgs, setDraftArgs] = React.useState(initialGates[0]?.args ?? "")

  const gatesSignature = initialGates.map((g) => g.id).join("|")
  const decidedSignature = initialDecided.map((d) => d.id).join("|")

  React.useEffect(() => {
    setGates(initialGates)
    setCursor(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gatesSignature])

  React.useEffect(() => {
    setHistory(initialDecided)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decidedSignature])

  const safeIndex = Math.min(cursor, Math.max(0, gates.length - 1))
  const top = gates[safeIndex]

  React.useEffect(() => {
    setDraftArgs(top?.args ?? "")
    setEditing(false)
    setShowContext(false)
  }, [top?.id, top?.args])

  const totalHandled = history.length
  const totalCount = gates.length + totalHandled
  const waitingCount = gates.length

  function decide(decision: "approved" | "rejected" | "edited") {
    if (!top) return
    const nextArgs = decision === "edited" ? draftArgs : top.args
    onResolve?.(top.id, decision, decision === "edited" ? draftArgs : undefined)
    setHistory((prev) => [
      {
        id: top.id,
        agent: top.agent ?? top.tool,
        action: top.action,
        decision,
        time: "just now",
        args: nextArgs,
      },
      ...prev,
    ])
    setGates((prev) => {
      const next = prev.filter((g) => g.id !== top.id)
      setCursor((idx) => Math.min(idx, Math.max(0, next.length - 1)))
      return next
    })
  }

  function undoHistory(entry: ApprovalGateDecision) {
    const original = initialGates.find((g) => g.id === entry.id) ?? {
      id: entry.id,
      tool: entry.agent,
      action: entry.action,
      args: entry.args ?? "{}",
      agent: entry.agent,
    }
    setHistory((prev) => prev.filter((item) => item.id !== entry.id))
    setGates((prev) => [original, ...prev])
    setCursor(0)
    onUndo?.(entry.id)
  }

  const runSummary =
    waitingCount === 0
      ? "Running – nothing waits"
      : top?.holdsSteps
        ? `Blocked · holds ${top.holdsSteps} ${top.holdsSteps === 1 ? "step" : "steps"}`
        : "Waiting for approval"

  return (
    <AgentSurface
      data-slot="approval-gates"
      aria-label={labels?.title ?? title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ShieldCheck size={15} weight="light" aria-hidden />
          </span>
        }
        title={labels?.title ?? title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={waitingCount > 0 ? "waiting" : "running"}
            label={waitingCount > 0 ? "Needs you" : "Running"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: labels?.waiting ?? "Waiting on you", value: waitingCount },
            { label: labels?.decided ?? "Decided", value: `${totalHandled}/${totalCount}` },
            { label: labels?.run ?? "Run", value: runSummary },
          ]}
        />
      ) : null}

      {top ? (
        <div className="relative pb-2.5">
          {gates.length > 2 ? (
            <div
              aria-hidden
              className="mx-5 h-2 translate-y-2 rounded-t-xl bg-muted/25 shadow-[var(--shadow-surface)]"
            />
          ) : null}
          {gates.length > 1 ? (
            <div
              aria-hidden
              className="mx-2.5 h-2 translate-y-1 rounded-t-xl bg-muted/45 shadow-[var(--shadow-surface)]"
            />
          ) : null}

          <div
            key={top.id}
            className="s02-pop-in flex flex-col gap-3 rounded-xl bg-muted/45 p-3.5 shadow-[var(--shadow-card)] sm:p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <AgentMark name={top.agent ?? top.tool} active size="sm" />
                <span className="truncate font-dotmatrix text-xs text-foreground">
                  {top.agent ?? top.tool}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                  · {top.tool}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {top.risk ? (
                  <Badge variant="outline" className="mr-1 font-dotmatrix text-[0.6rem] uppercase">
                    {top.risk} RISK
                  </Badge>
                ) : null}
                {gates.length > 1 ? (
                  <div className="flex items-center gap-1 rounded-md bg-card/80 px-1 py-0.5">
                    <button
                      type="button"
                      aria-label="Previous gate"
                      onClick={() =>
                        setCursor((i) => (i - 1 + gates.length) % gates.length)
                      }
                      className="rounded p-1 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <CaretLeft size={12} weight="light" />
                    </button>
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {safeIndex + 1} of {gates.length}
                    </span>
                    <button
                      type="button"
                      aria-label="Next gate"
                      onClick={() => setCursor((i) => (i + 1) % gates.length)}
                      className="rounded p-1 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <CaretRight size={12} weight="light" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-normal text-foreground">{top.action}</p>
              {top.holdsSteps ? (
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                  Holds {top.holdsSteps} {top.holdsSteps === 1 ? "step" : "steps"}
                </span>
              ) : null}
            </div>

            {editing ? (
              <Textarea
                value={draftArgs}
                onChange={(e) => setDraftArgs(e.target.value)}
                rows={3}
                aria-label="Edit arguments"
                className="font-dotmatrix text-xs"
              />
            ) : (
              <pre className="overflow-x-auto rounded-lg bg-card p-3 font-dotmatrix text-xs text-muted-foreground shadow-[var(--shadow-surface)]">
                {top.args}
              </pre>
            )}

            {top.beforeThis?.length || top.touches?.length ? (
              <div>
                <button
                  type="button"
                  aria-expanded={showContext}
                  onClick={() => setShowContext((v) => !v)}
                  className="inline-flex items-center gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <CaretDown
                    size={11}
                    weight="light"
                    className={cn("transition-transform duration-200", showContext && "rotate-180")}
                  />
                  {showContext
                    ? (labels?.lessContext ?? "Less context")
                    : (labels?.fullContext ?? "Full context")}
                </button>
                {showContext ? (
                  <div className="s02-pop-in mt-2 grid gap-2.5 rounded-lg bg-card/80 p-3 text-xs">
                    {top.beforeThis?.length ? (
                      <div>
                        <p className="text-micro mb-1">Before this</p>
                        <ul className="grid gap-1 text-muted-foreground">
                          {top.beforeThis.map((item) => (
                            <li key={item} className="flex items-baseline gap-2">
                              <span aria-hidden className="text-foreground/50">·</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {top.touches?.length ? (
                      <div>
                        <p className="text-micro mb-1">Touches</p>
                        <div className="flex flex-wrap gap-1.5">
                          {top.touches.map((file) => (
                            <span
                              key={file}
                              className="rounded bg-muted px-2 py-0.5 font-dotmatrix text-[0.65rem] text-foreground"
                            >
                              {file}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-2 pt-0.5 sm:grid-cols-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => decide("rejected")}
                className="min-h-10 gap-1.5 sm:min-h-8"
              >
                <X size={13} weight="light" aria-hidden />
                {labels?.reject ?? "Reject"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditing((v) => !v)}
                className="min-h-10 gap-1.5 sm:min-h-8"
              >
                <PencilSimple size={13} weight="light" aria-hidden />
                {editing ? "Preview" : (labels?.modify ?? "Modify")}
              </Button>
              <Button
                size="sm"
                onClick={() => decide(editing ? "edited" : "approved")}
                className="min-h-10 gap-1.5 sm:min-h-8"
              >
                <Check size={13} weight="light" aria-hidden />
                {editing
                  ? (labels?.saveAndApprove ?? "Save & OK")
                  : (labels?.approve ?? "Approve")}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="s02-pop-in flex flex-col items-center gap-2 rounded-xl bg-muted/30 px-4 py-8 text-center">
          <span className="grid size-8 place-items-center rounded-full bg-muted text-foreground">
            <Check size={15} weight="light" aria-hidden />
          </span>
          <p className="text-sm font-normal text-foreground">
            {labels?.nothingWaits ?? "Nothing waits for you"}
          </p>
          <p className="text-xs text-muted-foreground">
            {labels?.nothingWaitsDetail ?? "New requests show up here as the agents ask"}
          </p>
          {initialGates.length > 0 ? (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                setGates(initialGates)
                setHistory(initialDecided)
                setCursor(0)
              }}
              className="mt-1 gap-1.5"
            >
              <ArrowCounterClockwise size={12} weight="light" />
              {labels?.replay ?? "Replay stack"}
            </Button>
          ) : null}
        </div>
      )}

      {history.length > 0 ? (
        <div className="grid gap-1.5 pt-1">
          <p className="text-micro px-0.5">Decided</p>
          <ul className="grid gap-1">
            {history.map((entry) => {
              const open = expandedHistoryId === entry.id
              return (
                <li
                  key={entry.id}
                  className="overflow-hidden rounded-lg bg-muted/30 transition-colors hover:bg-muted/45"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpandedHistoryId(open ? null : entry.id)}
                    className="flex min-h-9 w-full items-center gap-2.5 px-3 py-2 text-left text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    {entry.decision === "rejected" ? (
                      <X size={13} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
                    ) : (
                      <Check size={13} weight="light" className="shrink-0 text-foreground" aria-hidden />
                    )}
                    <span className="min-w-0 flex-1 truncate text-foreground">
                      {entry.action}
                    </span>
                    <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground sm:inline">
                      {entry.agent}
                    </span>
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground capitalize">
                      {entry.decision} · {entry.time}
                    </span>
                    <CaretDown
                      size={12}
                      weight="light"
                      className={cn(
                        "shrink-0 text-muted-foreground transition-transform duration-200",
                        open && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>
                  {open ? (
                    <div className="s02-pop-in flex flex-wrap items-center justify-between gap-2 border-t border-border/20 px-3 py-2 text-xs">
                      {entry.args ? (
                        <code className="min-w-0 flex-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                          {entry.args}
                        </code>
                      ) : null}
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => undoHistory(entry)}
                      >
                        Undo
                      </Button>
                    </div>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { ApprovalGates }
export type { ApprovalGateDecision, ApprovalGateItem, ApprovalGatesLabels }
