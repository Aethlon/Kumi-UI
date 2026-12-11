import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ClockCounterClockwiseIcon as ClockCounterClockwise,
} from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { checkpointListVariants } from "./checkpoint-list.variants"
import type { CheckpointListProps } from "./checkpoint-list.types"

const KIND_TONE: Record<string, string> = {
  milestone: "border-brand/30 bg-brand/10 text-brand",
  auto: "border-rx-sky/30 bg-rx-sky/10 text-rx-sky",
  manual: "border-rx-violet/30 bg-rx-violet/10 text-rx-violet",
}

function CheckpointList({
  checkpoints,
  title = "Checkpoints",
  subtitle,
  selectedId,
  defaultSelectedId,
  onSelect,
  onRestore,
  emptyLabel = "No checkpoints yet. Finished steps will appear here.",
  density = "comfortable",
  className,
}: CheckpointListProps) {
  const [internalId, setInternalId] = React.useState<string | undefined>(
    () => defaultSelectedId ?? checkpoints[checkpoints.length - 1]?.id,
  )
  const [restoredId, setRestoredId] = React.useState<string | null>(null)
  const controlled = selectedId !== undefined
  const activeId = controlled ? selectedId : internalId
  const active = checkpoints.find((c) => c.id === activeId) ?? checkpoints[checkpoints.length - 1]

  function select(id: string) {
    if (!controlled) setInternalId(id)
    onSelect?.(id)
  }

  function restore() {
    if (!active) return
    setRestoredId(active.id)
    onRestore?.(active.id)
  }

  return (
    <AgentSurface data-slot="checkpoint-list" aria-label={title} className={cn(checkpointListVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={
          <Badge variant="outline" className="font-dotmatrix text-[0.65rem]">
            {checkpoints.length} SAVED
          </Badge>
        }
      />
      {checkpoints.length === 0 ? (
        <p className="rounded-lg bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <ol
            className={cn(
              "relative flex flex-col gap-1.5 overscroll-contain pl-4",
              checkpoints.length > 6 && "max-h-80 overflow-y-auto pr-1",
            )}
          >
            {/* Rail through the dot centers: pl-4 + (-left-4) - translate-x-1/2 puts dot centers at ol x=0; first center 20px down, last 24px up on 44px rows. */}
            <span aria-hidden data-rail className="absolute top-5 bottom-6 left-[-0.5px] w-px bg-border/45" />
            {checkpoints.map((cp, index) => {
              const isActive = cp.id === active?.id
              const isPast = active ? index < checkpoints.findIndex((c) => c.id === active.id) : false
              return (
                <li
                  key={cp.id}
                  style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                  className="s02-reveal relative"
                >
                  <span
                    aria-hidden
                    key={isActive ? "active" : "idle"}
                    className={cn(
                      "absolute top-3.5 -left-4 size-3 -translate-x-1/2 rounded-full border transition-colors duration-200 ease-[var(--ease-snappy)]",
                      isActive
                        ? "s02-check-pop border-brand bg-brand ring-3 ring-brand/15"
                        : isPast
                          ? "border-foreground/50 bg-foreground/50"
                          : "border-border bg-card",
                    )}
                  />
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => select(cp.id)}
                    data-state={isActive ? "active" : "idle"}
                    className={cn(
                      "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50",
                      isActive ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "hover:bg-muted/40",
                    )}
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-2">
                      <span className="truncate text-sm font-normal text-foreground">{cp.label}</span>
                      {cp.kind ? (
                        <Badge variant="outline" className={cn("shrink-0 font-dotmatrix text-[0.58rem] uppercase transition-colors duration-200 ease-[var(--ease-snappy)]", KIND_TONE[cp.kind])}>
                          {cp.kind}
                        </Badge>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 items-center gap-2 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {cp.step !== undefined ? <span>STEP {cp.step}</span> : null}
                      <span>{cp.time}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
          {active ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)]">
              <p aria-live="polite" className="min-w-0 flex-1 text-xs font-normal text-muted-foreground">
                {restoredId === active.id ? `Restored ${active.label}` : (active.note ?? `Snapshot ${active.id} at step ${active.step ?? "—"}`)}
              </p>
              <Button variant="secondary" size="xs" onClick={restore} className="min-h-11 shrink-0 gap-1 sm:min-h-6">
                <ArrowCounterClockwise size={12} weight="light" aria-hidden />
                Restore
              </Button>
            </div>
          ) : null}
        </>
      )}
    </AgentSurface>
  )
}

export { CheckpointList }
