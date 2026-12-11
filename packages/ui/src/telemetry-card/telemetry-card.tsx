import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { telemetryCardVariants, type TelemetryCardVariantProps } from "./telemetry-card.variants"
import type { TelemetryCardProps } from "./telemetry-card.types"

function TelemetryCard({
  className,
  variant = "default",
  size = "md",
  label,
  value: initialValue = 42,
  unit,
  decimals = 0,
  min = 0,
  max = 100,
  warnAt,
  intervalMs = 1200,
  running: runningProp,
  defaultRunning = true,
  onRunningChange,
  onTick,
  ...props
}: TelemetryCardProps & TelemetryCardVariantProps) {
  const [internalRunning, setInternalRunning] = React.useState(defaultRunning)
  const running = runningProp ?? internalRunning
  const [value, setValue] = React.useState(initialValue)
  const [tick, setTick] = React.useState(0)
  const valueRef = React.useRef(initialValue)
  const tickRef = React.useRef(0)
  const onTickRef = React.useRef(onTick)
  onTickRef.current = onTick

  /* Re-seed when the starting value changes. */
  const seenInitial = React.useRef(initialValue)
  React.useEffect(() => {
    if (seenInitial.current !== initialValue) {
      seenInitial.current = initialValue
      valueRef.current = initialValue
      tickRef.current = 0
      setValue(initialValue)
      setTick(0)
    }
  }, [initialValue])

  React.useEffect(() => {
    if (!running || intervalMs <= 0) return
    const id = setInterval(() => {
      tickRef.current += 1
      const step = ((tickRef.current * 3) % 5) - 2
      const next = Math.min(max, Math.max(min, valueRef.current + step))
      valueRef.current = next
      setValue(next)
      setTick(tickRef.current)
      onTickRef.current?.(next, tickRef.current)
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, max, min, running])

  const toggle = React.useCallback(() => {
    const next = !running
    if (runningProp === undefined) setInternalRunning(next)
    onRunningChange?.(next)
  }, [onRunningChange, running, runningProp])

  const span = max - min || 1
  const pct = Math.min(100, Math.max(0, ((value - min) / span) * 100))
  const warning = warnAt !== undefined && value >= warnAt

  return (
    <div
      data-slot="telemetry-card"
      data-running={running || undefined}
      data-status={warning ? "warning" : "normal"}
      className={cn(telemetryCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              data-telemetry-dot=""
              className={cn(
                "size-2 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                warning ? "bg-rx-amber" : running ? "bg-rx-emerald" : "bg-muted-foreground",
                running && "s02-breathe",
              )}
            />
            <span data-telemetry-status="">{warning ? "Warning" : running ? "Live" : "Paused"}</span>
            <span className="font-dotmatrix tabular-nums">
              {`· T+${String(tick).padStart(4, "0")}`}
            </span>
          </span>
        </div>
        <button
          type="button"
          aria-label={running ? "Pause updates" : "Resume updates"}
          aria-pressed={running}
          onClick={toggle}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:size-9"
        >
          {running ? (
            <Pause size={16} weight="light" aria-hidden="true" />
          ) : (
            <Play size={16} weight="light" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="font-dotmatrix text-4xl leading-none text-foreground tabular-nums">
          {value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}
        </span>
        {unit ? <span className="text-sm text-muted-foreground">{unit}</span> : null}
      </div>

      <div
        role="meter"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={Math.round(value * 100) / 100}
        aria-valuetext={`${value.toLocaleString("en-US", { maximumFractionDigits: decimals })}${unit ?? ""}`}
        className="h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          data-telemetry-meter=""
          className={cn(
            "h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            warning ? "bg-rx-amber" : "bg-brand",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}

export { TelemetryCard }
