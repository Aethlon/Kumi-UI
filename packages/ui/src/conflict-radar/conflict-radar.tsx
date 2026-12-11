import * as React from "react"
import {
  CheckIcon as Check,
  GitMergeIcon as GitMerge,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface FileConflict {
  file: string
  choices: { agent: string; summary: string }[]
}

function ConflictRadar({
  conflicts,
  title = "Branch conflict radar",
  subtitle,
  showTelemetry = true,
  onMerge,
  picks: picksProp,
  defaultPicks,
  onPicksChange,
  className,
}: {
  conflicts: FileConflict[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onMerge?: (picks: Record<string, string>) => void
  /** Controlled resolution picks, keyed by file. */
  picks?: Record<string, string>
  /** Initial picks when uncontrolled. */
  defaultPicks?: Record<string, string>
  /** Fires whenever a pick changes (controlled or not). */
  onPicksChange?: (picks: Record<string, string>) => void
  className?: string
}) {
  const [internalPicks, setInternalPicks] = React.useState<Record<string, string>>(defaultPicks ?? {})
  const picks = picksProp ?? internalPicks
  const [merged, setMerged] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  function pick(file: string, agent: string) {
    setMerged(false)
    const next = { ...picks, [file]: agent }
    if (picksProp === undefined) setInternalPicks(next)
    onPicksChange?.(next)
  }

  const resolvedCount = conflicts.filter((c) => c.file in picks).length
  const allResolved = conflicts.length > 0 && resolvedCount === conflicts.length
  const resolvedPct = conflicts.length > 0 ? Math.round((resolvedCount / conflicts.length) * 100) : 0
  const agentList = Array.from(
    new Set(conflicts.flatMap((c) => c.choices.map((ch) => ch.agent))),
  )

  return (
    <AgentSurface
      data-slot="conflict-radar"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Warning size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-2">
            <AgentStatusPill
              status={merged ? "done" : allResolved ? "running" : "waiting"}
              label={
                merged
                  ? "Merged"
                  : allResolved
                    ? "Ready to merge"
                    : `${conflicts.length - resolvedCount} conflicts`
              }
              className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            />
            <Button
              size="xs"
              disabled={!allResolved || merged}
              onClick={() => {
                setMerged(true)
                onMerge?.(picks)
              }}
              className="min-h-11 gap-1 sm:min-h-6"
            >
              <GitMerge size={13} weight="light" aria-hidden />
              {merged ? "Merged" : "Merge"}
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Agents", value: agentList.length },
            { label: "Collisions", value: conflicts.length },
            { label: "Settled", value: `${resolvedCount}/${conflicts.length}` },
          ]}
        />
      ) : null}

      <div
        role="progressbar"
        aria-label="Conflicts resolved"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={resolvedPct}
        data-slot="conflict-progress"
        className="h-1 w-full overflow-hidden rounded-full bg-muted"
      >
        <span
          aria-hidden
          data-ready={mounted ? "true" : "false"}
          className="block h-full rounded-full bg-rx-emerald transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${mounted ? resolvedPct : 0}%` }}
        />
      </div>

      <p aria-live="polite" className="sr-only">
        {merged ? "Conflicts merged." : `${resolvedCount} of ${conflicts.length} conflicts resolved.`}
      </p>

      <div className="grid gap-2.5 overscroll-contain">
        {conflicts.map((conflict, conflictIndex) => {
          const picked = picks[conflict.file]
          return (
            <div
              key={conflict.file}
              style={{ animationDelay: `${Math.min(conflictIndex * 50, 250)}ms` }}
              className="s02-reveal rounded-xl bg-muted/35 p-3"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-dotmatrix text-xs text-foreground">
                  {conflict.file}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)]">
                  {picked ? `KEEP · ${picked}` : "PICK RESOLUTION"}
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {conflict.choices.map((choice) => {
                  const selected = picked === choice.agent
                  return (
                    <button
                      key={choice.agent}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        pick(conflict.file, choice.agent)
                      }}
                      className={cn(
                        "flex min-h-11 flex-col gap-1.5 rounded-lg p-2.5 text-left outline-none transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-0",
                        selected
                          ? "bg-foreground text-background shadow-[var(--shadow-surface)]"
                          : "bg-card text-foreground hover:bg-muted/70",
                      )}
                    >
                      <span className="flex items-center gap-2 font-dotmatrix text-[0.65rem] uppercase">
                        <AgentMark
                          name={choice.agent}
                          size="sm"
                          className={cn(
                            "transition-colors duration-200 ease-[var(--ease-snappy)]",
                            selected ? "bg-background/20" : undefined,
                          )}
                        />
                        {choice.agent}
                        {selected ? <Check size={11} weight="light" className="s02-check-pop" aria-hidden /> : null}
                      </span>
                      <span className="text-xs leading-snug">{choice.summary}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </AgentSurface>
  )
}

export { ConflictRadar }
export type { FileConflict }
