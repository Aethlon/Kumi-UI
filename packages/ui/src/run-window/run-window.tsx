import * as React from "react"
import { CaretLeft, CaretRight, Clock } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

function formatHour(hour: number) {
  return `${String(hour).padStart(2, "0")}:00`
}

function RunWindow({
  agent = "Nightly Sweeper",
  defaultStartHour = 2,
  defaultEndHour = 6,
  nowHour = 4.2,
  showTelemetry = true,
  onChange,
  className,
}: {
  agent?: string
  defaultStartHour?: number
  defaultEndHour?: number
  nowHour?: number
  showTelemetry?: boolean
  onChange?: (startHour: number, endHour: number) => void
  className?: string
}) {
  const [startHour, setStartHour] = React.useState(defaultStartHour)
  const [endHour, setEndHour] = React.useState(defaultEndHour)

  function shift(delta: number) {
    const duration = endHour - startHour
    const nextStart = Math.max(0, Math.min(24 - duration, startHour + delta))
    const nextEnd = nextStart + duration
    setStartHour(nextStart)
    setEndHour(nextEnd)
    onChange?.(nextStart, nextEnd)
  }

  const leftPct = (startHour / 24) * 100
  const widthPct = ((endHour - startHour) / 24) * 100
  const nowPct = (Math.min(24, Math.max(0, nowHour)) / 24) * 100
  const inWindow = nowHour >= startHour && nowHour <= endHour

  return (
    <AgentSurface
      data-slot="run-window"
      aria-label={`${agent} run window`}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={agent} active={inWindow} size="sm" />}
        title={agent}
        subtitle={`${formatHour(startHour)} – ${formatHour(endHour)} UTC`}
        right={
          <div className="flex items-center gap-1">
            <AgentStatusPill
              status={inWindow ? "running" : "idle"}
              label={inWindow ? "Inside window" : "Outside window"}
            />
            <Button
              size="icon-xs"
              variant="secondary"
              disabled={startHour <= 0}
              onClick={() => shift(-1)}
              aria-label="Shift window earlier"
            >
              <CaretLeft size={13} weight="light" />
            </Button>
            <Button
              size="icon-xs"
              variant="secondary"
              disabled={endHour >= 24}
              onClick={() => shift(1)}
              aria-label="Shift window later"
            >
              <CaretRight size={13} weight="light" />
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Window", value: `${formatHour(startHour)}–${formatHour(endHour)}` },
            { label: "Duration", value: `${endHour - startHour}h` },
            { label: "Now UTC", value: formatHour(Math.floor(nowHour)) },
          ]}
        />
      ) : null}

      <div className="relative h-12 rounded-xl bg-muted/40 px-1">
        {[0, 6, 12, 18, 24].map((tick) => (
          <span
            key={tick}
            aria-hidden
            className="absolute top-0 bottom-0 w-px bg-border/35"
            style={{ left: `${(tick / 24) * 100}%` }}
          />
        ))}
        <div
          className="absolute top-2 bottom-2 flex items-center justify-between rounded-lg bg-foreground/85 px-1.5 text-background transition-[left,width] duration-300 ease-[var(--ease-smooth)]"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        >
          <span aria-hidden className="h-4 w-0.5 rounded-full bg-background/50" />
          <span className="inline-flex items-center gap-1 truncate font-dotmatrix text-[0.6rem] uppercase">
            <Clock size={10} weight="light" aria-hidden />
            ALLOW
          </span>
          <span aria-hidden className="h-4 w-0.5 rounded-full bg-background/50" />
        </div>
        <div
          aria-hidden
          className="absolute -top-1 -bottom-1 w-px bg-foreground"
          style={{ left: `${nowPct}%` }}
        />
      </div>

      <div className="flex justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>
    </AgentSurface>
  )
}

export { RunWindow }
