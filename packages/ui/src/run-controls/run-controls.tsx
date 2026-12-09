import * as React from "react"
import { ArrowClockwise, PaperPlaneTilt, Play, Sliders, Square } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
} from "../agent-ui"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

type RunControlsMode = "chat" | "act"
type RunControlsState = "running" | "stopped" | "idle"

function RunControls({
  initialState = "running",
  initialMode = "act",
  title = "Run controls",
  subtitle,
  onStop,
  onResume,
  onRetry,
  onSteer,
  className,
}: {
  initialState?: RunControlsState
  initialMode?: RunControlsMode
  title?: string
  subtitle?: string
  onStop?: () => void
  onResume?: () => void
  onRetry?: () => void
  onSteer?: (prompt: string, mode: RunControlsMode) => void
  className?: string
}) {
  const [state, setState] = React.useState<RunControlsState>(initialState)
  const [mode, setMode] = React.useState<RunControlsMode>(initialMode)
  const [note, setNote] = React.useState("")
  const [queued, setQueued] = React.useState<string[]>([])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const clean = note.trim()
    if (!clean) return
    setQueued((q) => [...q, clean])
    setNote("")
    onSteer?.(clean, mode)
  }

  return (
    <AgentSurface
      data-slot="run-controls"
      data-state={state}
      aria-label={title}
      className={cn("max-w-xl gap-2.5", className)}
    >
      <AgentSurfaceHeader
        icon={<Sliders size={15} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={state === "running" ? "running" : state === "stopped" ? "paused" : "idle"}
            label={state}
          />
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Execution mode"
          className="inline-flex rounded-lg bg-muted/45 p-0.5"
        >
          {(["chat", "act"] as const).map((entry) => (
            <button
              key={entry}
              type="button"
              aria-pressed={mode === entry}
              onClick={() => setMode(entry)}
              className={cn(
                "min-h-8 rounded-md px-2.5 font-dotmatrix text-[0.65rem] uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7",
                mode === entry
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {entry}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {state === "running" ? (
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                setState("stopped")
                onStop?.()
              }}
              className="gap-1"
            >
              <Square size={11} weight="fill" aria-hidden />
              Stop
            </Button>
          ) : (
            <Button
              size="xs"
              onClick={() => {
                setState("running")
                onResume?.()
              }}
              className="gap-1"
            >
              <Play size={11} weight="fill" aria-hidden />
              Resume
            </Button>
          )}
          <Button
            size="xs"
            variant="ghost"
            onClick={() => {
              setState("running")
              onRetry?.()
            }}
            className="gap-1"
          >
            <ArrowClockwise size={12} weight="light" aria-hidden />
            Retry
          </Button>
        </div>
      </div>

      {queued.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5">
          {queued.map((item, idx) => (
            <li
              key={`${item}-${idx}`}
              className="rounded-md bg-muted/50 px-2 py-1 font-dotmatrix text-[0.65rem] text-foreground"
            >
              QUEUED: {item}
            </li>
          ))}
        </ul>
      ) : null}

      <form onSubmit={submit} className="flex items-center gap-2">
        <Input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={
            state === "running"
              ? `Steer active ${mode} run…`
              : "Queue next instruction…"
          }
          aria-label="Steer or queue prompt"
          className="flex-1"
        />
        <Button type="submit" size="sm" disabled={!note.trim()} className="gap-1.5">
          <PaperPlaneTilt size={13} weight="light" aria-hidden />
          Queue
        </Button>
      </form>
    </AgentSurface>
  )
}

export { RunControls }
export type { RunControlsMode, RunControlsState }
