import * as React from "react"
import { ArrowCounterClockwise, ArrowsClockwise, Pause, Play } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface RelayHop {
  id: string
  agent: string
  role: string
  log: string
  duration?: string
}

function HandoffRelay({
  hops,
  title = "Handoff relay",
  subtitle,
  showTelemetry = true,
  className,
}: {
  hops: RelayHop[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing || hops.length < 2) return
    const timer = window.setInterval(() => {
      setActiveIndex((idx) => {
        if (idx >= hops.length - 1) {
          setPlaying(false)
          return idx
        }
        return idx + 1
      })
    }, 850)
    return () => window.clearInterval(timer)
  }, [playing, hops.length])

  const currentHop = hops[activeIndex]

  return (
    <AgentSurface
      data-slot="handoff-relay"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ArrowsClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={playing ? "running" : "done"}
              label={currentHop ? `Hop ${activeIndex + 1}/${hops.length}` : "Ready"}
            />
            <Button
              size="icon-xs"
              variant="ghost"
              onClick={() => {
                setPlaying(false)
                setActiveIndex(0)
              }}
              aria-label="Reset relay"
            >
              <ArrowCounterClockwise size={13} weight="light" />
            </Button>
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                if (!playing && activeIndex >= hops.length - 1) setActiveIndex(0)
                setPlaying((p) => !p)
              }}
              className="gap-1"
            >
              {playing ? <Pause size={12} weight="light" /> : <Play size={12} weight="light" />}
              {playing ? "Pause" : "Replay"}
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Total Hops", value: hops.length },
            { label: "Active", value: currentHop?.agent ?? "—" },
            { label: "Latency", value: currentHop?.duration ?? "—" },
          ]}
        />
      ) : null}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {hops.map((hop, idx) => {
          const passed = idx < activeIndex
          const current = idx === activeIndex
          return (
            <button
              key={hop.id}
              type="button"
              aria-pressed={current}
              onClick={() => {
                setPlaying(false)
                setActiveIndex(idx)
              }}
              className={cn(
                "flex flex-col gap-1.5 rounded-xl p-2.5 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                current
                  ? "bg-muted/85 shadow-[var(--shadow-surface)]"
                  : passed
                    ? "bg-muted/45"
                    : "bg-muted/25 opacity-60",
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <AgentMark name={hop.agent} active={current} size="sm" />
                <span className="font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                  {hop.duration ?? `0${idx + 1}`}
                </span>
              </div>
              <p className="truncate text-xs font-normal text-foreground">{hop.agent}</p>
              <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
                {hop.role}
              </p>
            </button>
          )
        })}
      </div>

      <ol className="grid gap-1 font-dotmatrix text-xs">
        {hops.slice(0, activeIndex + 1).map((hop, idx) => (
          <li
            key={hop.id}
            className="s02-pop-in flex items-baseline gap-2.5 rounded-lg bg-muted/35 px-3 py-1.5 text-muted-foreground"
          >
            <span className="text-foreground">0{idx + 1}</span>
            <span className="shrink-0 text-foreground">{hop.agent}</span>
            <span className="min-w-0 flex-1 truncate">{hop.log}</span>
          </li>
        ))}
      </ol>
    </AgentSurface>
  )
}

export { HandoffRelay }
export type { RelayHop }
