import * as React from "react"
import {
  PaperPlaneTiltIcon as PaperPlaneTilt,
  SlidersHorizontalIcon as SlidersHorizontal,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

type AgentSteeringNoteState = "queued" | "applied"

interface AgentSteeringNote {
  id: string
  text: string
  state: AgentSteeringNoteState
}

function AgentSteering({
  title = "Live steering",
  status = "Running",
  subtitle,
  notes: initialNotes,
  planSteps: initialPlan,
  showTelemetry = true,
  onInterrupt,
  onApply,
  className,
}: {
  title?: string
  status?: string
  subtitle?: string
  notes: AgentSteeringNote[]
  planSteps: string[]
  showTelemetry?: boolean
  onInterrupt?: (note: string) => void
  onApply?: (note: string) => void
  className?: string
}) {
  const uid = React.useId()
  const [notes, setNotes] = React.useState(initialNotes)
  const [plan, setPlan] = React.useState(() =>
    initialPlan.map((step, i) => ({ id: `init-${i}`, text: step })),
  )
  const [draft, setDraft] = React.useState("")

  const trimmed = draft.trim()
  const queuedCount = notes.filter((n) => n.state === "queued").length
  const appliedCount = notes.filter((n) => n.state === "applied").length
  const normalizedStatus = status.toLowerCase()
  const pillStatus = normalizedStatus.includes("pause")
    ? "paused"
    : /wait|approv|block/.test(normalizedStatus)
      ? "waiting"
      : "running"

  function applyNote(target: AgentSteeringNote) {
    setNotes((curr) => curr.map((n) => (n.id === target.id ? { ...n, state: "applied" } : n)))
    setPlan((curr) =>
      curr.some((p) => p.text === target.text)
        ? curr
        : [{ id: `applied-${target.id}`, text: target.text }, ...curr],
    )
    onApply?.(target.text)
  }

  function interruptNow() {
    if (!trimmed) return
    const id = `int-${Date.now()}`
    setNotes((curr) => [{ id, text: trimmed, state: "applied" }, ...curr])
    setPlan((curr) => [{ id: `plan-${id}`, text: trimmed }, ...curr])
    setDraft("")
    onInterrupt?.(trimmed)
  }

  function queueDraft(event: React.FormEvent) {
    event.preventDefault()
    if (!trimmed) return
    const id = `q-${Date.now()}`
    setNotes((curr) => [...curr, { id, text: trimmed, state: "queued" }])
    setDraft("")
  }

  return (
    <AgentSurface
      data-slot="agent-steering"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<SlidersHorizontal size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill status={pillStatus} label={status} />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Queued", value: queuedCount },
            { label: "Applied", value: appliedCount },
            { label: "Plan Steps", value: plan.length },
          ]}
        />
      ) : null}

      <form onSubmit={queueDraft} className="grid gap-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor={`${uid}-input`} className="sr-only">
            Note for the running agent
          </label>
          <Input
            id={`${uid}-input`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Steer active step or queue for next step…"
            className="flex-1"
          />
          <div className="flex shrink-0 items-center gap-1.5">
            <Button type="button" size="sm" onClick={interruptNow} disabled={!trimmed} className="gap-1.5">
              <PaperPlaneTilt size={13} weight="light" aria-hidden />
              Interrupt now
            </Button>
            <Button type="submit" size="sm" variant="secondary" disabled={!trimmed}>
              Queue next
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Enter queues for the next step. Interrupt injects directly into the active plan.
        </p>
      </form>

      <div className="grid gap-3 rounded-xl bg-muted/30 p-3 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-micro">Steering notes</p>
            <span aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              <span
                key={queuedCount}
                className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
              >
                {queuedCount} QUEUED
              </span>
            </span>
          </div>
          <ul className="s02-list-in grid gap-1.5">
            {notes.map((note) => (
              <li
                key={note.id}
                data-state={note.state}
                className="flex min-h-11 items-center justify-between gap-2 rounded-lg bg-card px-2.5 py-2 shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:min-h-0"
              >
                <span className="min-w-0 flex-1 text-xs break-words text-foreground">
                  {note.text}
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    key={note.state}
                    className={cn(
                      "animate-[s02-fade-in_180ms_var(--ease-snappy)] rounded px-1.5 py-0.5 font-dotmatrix text-[0.58rem] uppercase motion-reduce:animate-none",
                      note.state === "applied"
                        ? "bg-rx-emerald/12 text-rx-emerald"
                        : "bg-rx-amber/12 text-rx-amber",
                    )}
                  >
                    {note.state}
                  </span>
                  {note.state === "queued" ? (
                    <Button
                      type="button"
                      size="xs"
                      variant="ghost"
                      className="min-h-11 sm:min-h-0"
                      onClick={() => applyNote(note)}
                    >
                      Apply
                    </Button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          {notes.length === 0 ? (
            <p className="text-xs text-muted-foreground">No steering notes</p>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-micro">Active plan</p>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {plan.length} STEPS
            </span>
          </div>
          <ol className="s02-list-in grid gap-1">
            {plan.map((step, index) => (
              <li
                key={step.id}
                className="flex min-h-11 items-baseline gap-2 rounded-lg bg-muted/40 px-2.5 py-1.5 text-xs transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 motion-reduce:transition-none sm:min-h-0"
              >
                <span className="w-5 shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 break-words text-foreground">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AgentSurface>
  )
}

export { AgentSteering }
export type { AgentSteeringNote, AgentSteeringNoteState }
