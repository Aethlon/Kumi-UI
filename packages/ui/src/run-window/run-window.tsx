import * as React from "react"
import {
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
  ClockIcon as Clock,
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
      data-start-hour={startHour}
      data-end-hour={endHour}
      data-in-window={inWindow ? "" : undefined}
      aria-label={`${agent} run window`}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={agent} active={inWindow} size="sm" />}
        title={agent}
        subtitle={`${formatHour(startHour)} – ${formatHour(endHour)} UTC`}
        right={
          <div className="flex items-center gap-1">
            <span
              key={inWindow ? "inside" : "outside"}
              className="inline-flex motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              <AgentStatusPill
                status={inWindow ? "running" : "idle"}
                label={inWindow ? "Inside window" : "Outside window"}
              />
            </span>
            <Button
              size="icon-xs"
              variant="secondary"
              disabled={startHour <= 0}
              onClick={() => shift(-1)}
              aria-label="Shift window earlier"
              className="max-sm:min-h-11 max-sm:min-w-11"
            >
              <CaretLeft size={13} weight="light" />
            </Button>
            <Button
              size="icon-xs"
              variant="secondary"
              disabled={endHour >= 24}
              onClick={() => shift(1)}
              aria-label="Shift window later"
              className="max-sm:min-h-11 max-sm:min-w-11"
            >
              <CaretRight size={13} weight="light" />
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          className="s02-list-in"
          cells={[
            {
              label: "Window",
              value: (
                <span
                  key={`${startHour}-${endHour}`}
                  className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                >
                  {formatHour(startHour)}–{formatHour(endHour)}
                </span>
              ),
            },
            {
              label: "Duration",
              value: (
                <span
                  key={endHour - startHour}
                  className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                >
                  {endHour - startHour}h
                </span>
              ),
            },
            { label: "Now UTC", value: formatHour(Math.floor(nowHour)) },
          ]}
        />
      ) : null}

      <div className="relative h-12 rounded-xl bg-muted/40 px-1">
        <div aria-hidden className="s02-list-in pointer-events-none absolute inset-0">
          {[0, 6, 12, 18, 24].map((tick) => (
            <span
              key={tick}
              className="absolute top-0 bottom-0 w-px bg-border/35"
              style={{ left: `${(tick / 24) * 100}%` }}
            />
          ))}
        </div>
        <div
          className="absolute top-2 bottom-2 flex items-center justify-between overflow-hidden rounded-lg bg-brand px-1.5 text-brand-foreground transition-[left,width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        >
          <span aria-hidden className="h-4 w-0.5 shrink-0 rounded-full bg-brand-foreground/40" />
          <span className="inline-flex min-w-0 items-center gap-1 truncate font-dotmatrix text-[0.6rem] uppercase">
            <Clock size={10} weight="light" aria-hidden />
            ALLOW
          </span>
          <span aria-hidden className="h-4 w-0.5 shrink-0 rounded-full bg-brand-foreground/40" />
        </div>
        <div
          aria-hidden
          className="absolute -top-1 -bottom-1 w-px bg-rx-sky transition-[left] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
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
