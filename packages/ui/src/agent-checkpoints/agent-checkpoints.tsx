import * as React from "react"
import { ArrowCounterClockwise, ClockCounterClockwise } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface AgentCheckpoint {
  id: string
  label: string
  time: string
  note?: string
}

function AgentCheckpoints({
  checkpoints,
  title = "Checkpoints",
  subtitle,
  showTelemetry = true,
  onRewind,
  className,
}: {
  checkpoints: AgentCheckpoint[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onRewind?: (id: string) => void
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState(() => Math.max(0, checkpoints.length - 1))
  const [rewoundId, setRewoundId] = React.useState<string | null>(null)
  const active = checkpoints[activeIndex]

  return (
    <AgentSurface
      data-slot="agent-checkpoints"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={rewoundId ? "waiting" : "done"}
            label={rewoundId ? `Rewound` : `${checkpoints.length} Saved`}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Saved", value: checkpoints.length },
            { label: "Inspecting", value: active ? `#${activeIndex + 1}` : "—" },
            { label: "Timestamp", value: active?.time ?? "—" },
          ]}
        />
      ) : null}

      <ol className="relative grid gap-1.5 pl-4">
        <span aria-hidden className="absolute top-3 bottom-3 left-[6px] w-px bg-border/45" />
        {checkpoints.map((cp, index) => {
          const isActive = index === activeIndex
          const isPast = index < activeIndex
          const isRewound = rewoundId === cp.id
          return (
            <li key={cp.id} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute top-3.5 -left-4 size-3 -translate-x-1/2 rounded-full border transition-all",
                  isActive
                    ? "border-foreground bg-foreground ring-3 ring-foreground/15"
                    : isPast
                      ? "border-foreground/50 bg-foreground/50"
                      : "border-border bg-card",
                )}
              />
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isActive
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "hover:bg-muted/40",
                )}
              >
                <span className="min-w-0 flex-1 truncate text-sm text-foreground">{cp.label}</span>
                <span className="flex shrink-0 items-center gap-2">
                  {isRewound ? (
                    <span className="rounded bg-foreground px-1.5 py-0.5 font-dotmatrix text-[0.58rem] text-background uppercase">
                      RESTORED
                    </span>
                  ) : null}
                  <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {cp.time}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      {active ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2.5 text-xs">
          <p className="min-w-0 flex-1 text-muted-foreground">
            {active.note ?? `Snapshot ${active.id} at ${active.time}`}
          </p>
          <Button
            variant="secondary"
            size="xs"
            onClick={() => {
              setRewoundId(active.id)
              onRewind?.(active.id)
            }}
            className="shrink-0 gap-1"
          >
            <ArrowCounterClockwise size={12} weight="light" aria-hidden />
            Rewind to here
          </Button>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentCheckpoints }
export type { AgentCheckpoint }
