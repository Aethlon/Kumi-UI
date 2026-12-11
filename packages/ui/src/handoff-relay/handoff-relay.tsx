import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  RefreshCwIcon as ArrowsClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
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
      data-playing={playing}
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ArrowsClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <span key={`${playing}-${activeIndex}`} className="s02-check-pop inline-flex motion-reduce:animate-none">
              <AgentStatusPill
                status={playing ? "running" : activeIndex >= hops.length - 1 ? "done" : "paused"}
                label={currentHop ? `Hop ${activeIndex + 1}/${hops.length}` : "Ready"}
              />
            </span>
            <Button
              size="icon-xs"
              variant="ghost"
              onClick={() => {
                setPlaying(false)
                setActiveIndex(0)
              }}
              disabled={activeIndex === 0 && !playing}
              aria-label="Reset relay"
              className="min-h-11 min-w-11 active:scale-95 sm:min-h-6 sm:min-w-6"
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
              className="min-h-11 gap-1 active:scale-[0.98] sm:min-h-6"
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
              data-hop={idx}
              data-active={current}
              data-passed={passed}
              aria-pressed={current}
              onClick={() => {
                setPlaying(false)
                setActiveIndex(idx)
              }}
              className={cn(
                "flex min-h-11 flex-col gap-1.5 rounded-xl p-2.5 text-left transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                current
                  ? "bg-muted/85 shadow-[var(--shadow-surface)]"
                  : passed
                    ? "bg-muted/45"
                    : "bg-muted/25 opacity-60",
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="flex items-center gap-1.5">
                  <AgentMark name={hop.agent} active={current} size="sm" />
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                      current ? "bg-brand s02-breathe" : passed ? "bg-rx-emerald" : "bg-muted-foreground/40",
                    )}
                  />
                </span>
                <span className="font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                  {hop.duration ?? `0${idx + 1}`}
                </span>
              </div>
              <p className="truncate text-xs font-normal text-foreground">{hop.agent}</p>
              <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
                {hop.role}
              </p>
              <span className="sr-only">{current ? "current hop" : passed ? "passed hop" : "upcoming hop"}</span>
            </button>
          )
        })}
      </div>

      <div aria-hidden className="h-1 w-full overflow-hidden rounded-full bg-muted/50">
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${hops.length > 0 ? ((activeIndex + 1) / hops.length) * 100 : 0}%` }}
        />
      </div>

      <ol className="grid max-h-44 gap-1 overflow-y-auto overscroll-contain font-dotmatrix text-xs">
        {hops.slice(0, activeIndex + 1).map((hop, idx) => (
          <li
            key={hop.id}
            className="flex items-baseline gap-2.5 rounded-lg bg-muted/35 px-3 py-1.5 text-muted-foreground motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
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
