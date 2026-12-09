import * as React from "react"
import { GitMerge, Warning } from "@phosphor-icons/react"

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
  className,
}: {
  conflicts: FileConflict[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onMerge?: (picks: Record<string, string>) => void
  className?: string
}) {
  const [picks, setPicks] = React.useState<Record<string, string>>({})
  const [merged, setMerged] = React.useState(false)

  const resolvedCount = conflicts.filter((c) => c.file in picks).length
  const allResolved = conflicts.length > 0 && resolvedCount === conflicts.length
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
            />
            <Button
              size="xs"
              disabled={!allResolved || merged}
              onClick={() => {
                setMerged(true)
                onMerge?.(picks)
              }}
              className="gap-1"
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

      <div className="grid gap-2.5">
        {conflicts.map((conflict) => {
          const picked = picks[conflict.file]
          return (
            <div key={conflict.file} className="rounded-xl bg-muted/35 p-3">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-dotmatrix text-xs text-foreground">
                  {conflict.file}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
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
                        setMerged(false)
                        setPicks((prev) => ({
                          ...prev,
                          [conflict.file]: choice.agent,
                        }))
                      }}
                      className={cn(
                        "flex flex-col gap-1.5 rounded-lg p-2.5 text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        selected
                          ? "bg-foreground text-background shadow-[var(--shadow-surface)]"
                          : "bg-card text-foreground hover:bg-muted/70",
                      )}
                    >
                      <span className="flex items-center gap-2 font-dotmatrix text-[0.65rem] uppercase">
                        <AgentMark
                          name={choice.agent}
                          size="sm"
                          className={selected ? "bg-background/20" : undefined}
                        />
                        {choice.agent}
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
