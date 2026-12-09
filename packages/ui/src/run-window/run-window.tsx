import * as React from "react"
import { CaretLeft, CaretRight } from "@phosphor-icons/react"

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
  onChange,
  className,
}: {
  agent?: string
  defaultStartHour?: number
  defaultEndHour?: number
  nowHour?: number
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

  return (
    <section
      data-slot="run-window"
      aria-label={`${agent} run window`}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-micro">{agent}</p>
          <p className="mt-0.5 font-dotmatrix text-sm text-foreground tabular-nums">
            {formatHour(startHour)} – {formatHour(endHour)} UTC
          </p>
        </div>
        <div className="flex items-center gap-1">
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
      </div>

      <div className="relative h-12 rounded-xl bg-muted/40 px-1">
        {/* Tick marks every 6h */}
        {[0, 6, 12, 18, 24].map((tick) => (
          <span
            key={tick}
            aria-hidden
            className="absolute top-0 bottom-0 w-px bg-border/35"
            style={{ left: `${(tick / 24) * 100}%` }}
          />
        ))}
        {/* Allowed window block */}
        <div
          className="absolute top-2 bottom-2 flex items-center justify-between rounded-lg bg-foreground/85 px-1.5 text-background transition-[left,width] duration-300 ease-[var(--ease-smooth)]"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        >
          <span aria-hidden className="h-4 w-0.5 rounded-full bg-background/50" />
          <span className="truncate font-dotmatrix text-[0.6rem] uppercase">
            ALLOW
          </span>
          <span aria-hidden className="h-4 w-0.5 rounded-full bg-background/50" />
        </div>
        {/* Now hairline */}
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
    </section>
  )
}

export { RunWindow }
