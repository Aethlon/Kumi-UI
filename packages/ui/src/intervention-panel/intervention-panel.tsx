import { useEffect, useRef, useState } from "react"
import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  PauseIcon as Pause,
  PencilSimpleIcon as PencilSimple,
  PlayIcon as Play,
  StopIcon as Stop,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"

export const interventionPanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal text-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 p-3 text-xs", default: "", lg: "gap-4 p-5" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type InterventionPanelVariantProps = VariantProps<typeof interventionPanelVariants>

export type InterventionState = "running" | "paused" | "waiting"

const STATE_LABEL: Record<InterventionState, string> = {
  running: "Running",
  paused: "Paused",
  waiting: "Waiting for you",
}

const STATE_DOT: Record<InterventionState, string> = {
  running: "bg-rx-emerald",
  paused: "bg-rx-amber",
  waiting: "bg-rx-sky",
}

export interface InterventionPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Panel heading. Defaults to "Run intervention". */
  title?: string
  /** Supporting line under the heading. */
  description?: string
  /** Controlled run state; omit for uncontrolled behaviour. */
  state?: InterventionState
  /** Initial state when uncontrolled. Defaults to "running". */
  defaultState?: InterventionState
  /** Current step label, e.g. "Step 3 of 8 · fetch_telemetry". */
  stepLabel?: string
  /** Operator note shown in the note well. */
  note?: string
  /** Initial note when uncontrolled. */
  defaultNote?: string
  /** Disables every control. */
  disabled?: boolean
  onPause?: () => void
  onResume?: () => void
  onStop?: () => void
  onSaveNote?: (note: string) => void
  onStateChange?: (state: InterventionState) => void
}

function InterventionPanel({
  title = "Run intervention",
  description,
  state,
  defaultState = "running",
  stepLabel,
  note,
  defaultNote = "",
  disabled = false,
  onPause,
  onResume,
  onStop,
  onSaveNote,
  onStateChange,
  variant,
  size,
  className,
  ...props
}: InterventionPanelProps & InterventionPanelVariantProps) {
  const [internalState, setInternalState] = useState<InterventionState>(defaultState)
  const current = state ?? internalState
  const [internalNote, setInternalNote] = useState(defaultNote)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(note ?? defaultNote)
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const shownNote = note ?? internalNote
  const statusLabel = editing ? "Editing note" : STATE_LABEL[current]

  useEffect(() => {
    if (!editing) return
    const frame = requestAnimationFrame(() => editorRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [editing])

  function transition(next: InterventionState) {
    if (state === undefined) setInternalState(next)
    onStateChange?.(next)
  }
  function handlePause() { transition("paused"); onPause?.() }
  function handleResume() { transition("running"); onResume?.() }
  function handleStop() { transition("waiting"); onStop?.() }
  function startEdit() { setDraft(shownNote); setEditing(true) }
  function saveEdit() {
    if (note === undefined) setInternalNote(draft)
    onSaveNote?.(draft)
    setEditing(false)
  }

  return (
    <div
      data-slot="intervention-panel"
      data-state={editing ? "editing" : current}
      className={cn(interventionPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {description ? (
            <p className="mt-0.5 text-xs font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <Badge
          variant={current === "running" && !editing ? "secondary" : "outline"}
          className="shrink-0 gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              editing ? "bg-muted-foreground" : STATE_DOT[current],
              current === "running" && !editing && "s02-breathe",
            )}
          />
          <span key={statusLabel} className="s02-pop-in motion-reduce:animate-none">
            {statusLabel}
          </span>
        </Badge>
      </div>
      <span aria-live="polite" className="sr-only">Status: {statusLabel}</span>
      {stepLabel ? (
        <p key={stepLabel} className="s02-pop-in min-w-0 truncate font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums motion-reduce:animate-none">{stepLabel}</p>
      ) : null}

      <div
        data-slot="intervention-note-editor"
        data-open={editing || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          editing ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        inert={!editing}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-2 pt-0.5">
            <textarea
              ref={editorRef}
              aria-label="Intervention note"
              value={draft}
              rows={3}
              disabled={disabled}
              onChange={(event) => setDraft(event.target.value)}
              className="w-full min-w-0 resize-y rounded-lg border border-border/35 bg-background px-3 py-2 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 motion-reduce:transition-none"
            />
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" disabled={disabled} onClick={saveEdit}>Save note</Button>
              <Button type="button" size="sm" variant="ghost" disabled={disabled} onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      </div>

      {!editing && shownNote ? (
        <p className="s02-reveal rounded-lg border border-border/35 bg-muted/40 px-3 py-2 text-sm font-normal break-words text-muted-foreground motion-reduce:animate-none">{shownNote}</p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {current === "running" && !editing ? (
          <Button type="button" size="sm" disabled={disabled} onClick={handlePause} className="min-h-11 sm:min-h-7">
            <Pause size={14} weight="light" aria-hidden data-icon="inline-start" /> Pause run
          </Button>
        ) : (
          <Button type="button" size="sm" disabled={disabled || editing} onClick={handleResume} className="min-h-11 sm:min-h-7">
            <Play size={14} weight="light" aria-hidden data-icon="inline-start" /> Resume run
          </Button>
        )}
        <Button type="button" size="sm" variant="ghost" disabled={disabled || editing} onClick={startEdit} className="min-h-11 sm:min-h-7">
          <PencilSimple size={14} weight="light" aria-hidden data-icon="inline-start" /> Edit note
        </Button>
        <Button type="button" size="sm" variant="destructive" disabled={disabled || editing} onClick={handleStop} className="min-h-11 sm:min-h-7">
          <Stop size={14} weight="light" aria-hidden data-icon="inline-start" /> Stop
        </Button>
      </div>
    </div>
  )
}
export { InterventionPanel }
