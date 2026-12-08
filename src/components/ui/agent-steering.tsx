import * as React from "react"
import { motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { easeSnappy } from "@/lib/motion"
import { cn } from "@/lib/utils"

type AgentSteeringNoteState = "queued" | "applied"

interface AgentSteeringNote {
  id: string
  text: string
  state: AgentSteeringNoteState
}

interface PlanStep {
  id: string
  text: string
}

function AgentSteering({
  notes: initialNotes = [],
  planSteps,
  title = "Steer this run",
  status = "Running",
  onQueue,
  onInterrupt,
  onApply,
  className,
}: {
  notes?: AgentSteeringNote[]
  planSteps?: string[]
  title?: string
  status?: string
  onQueue?: (note: AgentSteeringNote) => void
  onInterrupt?: (note: AgentSteeringNote) => void
  onApply?: (note: AgentSteeringNote) => void
  className?: string
}) {
  const counterRef = React.useRef(0)

  function nextId(prefix: string) {
    counterRef.current += 1
    return `${prefix}-${Date.now()}-${counterRef.current}`
  }

  function seedPlan(notes: AgentSteeringNote[]): PlanStep[] {
    if (planSteps) {
      return planSteps.map((text, index) => ({ id: `plan-seed-${index}`, text }))
    }
    return notes
      .filter((note) => note.state === "applied")
      .map((note) => ({ id: `plan-${note.id}`, text: note.text }))
  }

  const [notes, setNotes] = React.useState<AgentSteeringNote[]>(initialNotes)
  const [plan, setPlan] = React.useState<PlanStep[]>(() => seedPlan(initialNotes))
  const [draft, setDraft] = React.useState("")

  React.useEffect(() => {
    setNotes(initialNotes)
    setPlan(seedPlan(initialNotes))
    // seedPlan reads planSteps from props; reseed when either input changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNotes, planSteps])

  const firstQueued = notes.find((note) => note.state === "queued")
  const canQueue = draft.trim().length > 0
  const canInterrupt = canQueue || Boolean(firstQueued)

  function addToPlan(note: AgentSteeringNote) {
    const stepId = `plan-${note.id}`
    setPlan((prev) =>
      prev.some((step) => step.id === stepId) ? prev : [...prev, { id: stepId, text: note.text }],
    )
  }

  function applyNote(note: AgentSteeringNote) {
    const applied: AgentSteeringNote = { ...note, state: "applied" }
    setNotes((prev) => prev.map((item) => (item.id === note.id ? applied : item)))
    addToPlan(applied)
    return applied
  }

  function queueDraft(event?: React.FormEvent) {
    event?.preventDefault()
    const text = draft.trim()
    if (!text) return
    const note: AgentSteeringNote = { id: nextId("note"), text, state: "queued" }
    setNotes((prev) => [...prev, note])
    setDraft("")
    onQueue?.(note)
  }

  function interruptNow() {
    const text = draft.trim()
    if (text) {
      const note: AgentSteeringNote = { id: nextId("note"), text, state: "applied" }
      setNotes((prev) => [...prev, note])
      addToPlan(note)
      setDraft("")
      onInterrupt?.(note)
      return
    }
    if (firstQueued) {
      onInterrupt?.(applyNote(firstQueued))
    }
  }

  function handleApply(note: AgentSteeringNote) {
    onApply?.(applyNote(note))
  }

  return (
    <div
      data-slot="agent-steering"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] text-brand">
          <span aria-hidden className="size-1.5 rounded-full bg-brand s02-breathe" />
          {status.toUpperCase()}
        </span>
      </div>

      <form onSubmit={queueDraft} className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="agent-steering-input" className="sr-only">
            Note for the running agent
          </label>
          <Input
            id="agent-steering-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Add a note for the agent…"
            className="flex-1"
          />
          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              onClick={interruptNow}
              disabled={!canInterrupt}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              Interrupt now
            </Button>
            <Button type="submit" variant="secondary" disabled={!canQueue}>
              Queue for next step
            </Button>
          </div>
        </div>
        <p className="text-xs font-normal text-muted-foreground">
          Enter queues for the next step. Interrupt applies immediately and updates the plan.
        </p>
      </form>

      <div className="grid gap-3 rounded-xl bg-muted/30 p-3 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-micro">Notes queue</p>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {notes.filter((note) => note.state === "queued").length} QUEUED
            </span>
          </div>
          <ul className="flex flex-col gap-1.5">
            {notes.map((note) => (
              <motion.li
                key={note.id}
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={easeSnappy}
                className="flex items-center gap-2 rounded-lg bg-card px-2.5 py-2 shadow-[var(--shadow-surface)]"
              >
                <span className="min-w-0 flex-1 text-sm font-normal break-words text-foreground">
                  {note.text}
                </span>
                <span
                  data-state={note.state}
                  className={cn(
                    "shrink-0 rounded-full px-1.5 py-0.5 font-dotmatrix text-[0.65rem] uppercase",
                    note.state === "applied"
                      ? "bg-brand/10 text-brand"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {note.state}
                </span>
                {note.state === "queued" ? (
                  <Button
                    type="button"
                    size="xs"
                    variant="ghost"
                    onClick={() => handleApply(note)}
                    className="shrink-0 text-muted-foreground"
                  >
                    Apply
                  </Button>
                ) : null}
              </motion.li>
            ))}
          </ul>
          {notes.length === 0 ? (
            <p className="text-xs font-normal text-muted-foreground">No notes yet</p>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-micro">Plan</p>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {plan.length} {plan.length === 1 ? "STEP" : "STEPS"}
            </span>
          </div>
          <ol className="flex flex-col gap-1.5">
            {plan.map((step, index) => (
              <motion.li
                key={step.id}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={easeSnappy}
                className="flex items-baseline gap-2 rounded-lg px-2.5 py-2"
              >
                <span className="w-5 shrink-0 font-dotmatrix text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 text-sm font-normal break-words text-foreground">
                  {step.text}
                </span>
              </motion.li>
            ))}
          </ol>
          {plan.length === 0 ? (
            <p className="text-xs font-normal text-muted-foreground">
              No steps yet — applied notes land here
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { AgentSteering }
export type { AgentSteeringNote, AgentSteeringNoteState }
