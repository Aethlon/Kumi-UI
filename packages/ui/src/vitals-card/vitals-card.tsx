import * as React from "react"
import { HeartbeatIcon as Heartbeat, PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { EcgLine } from "../ecg-line/ecg-line"
import { vitalsCardVariants, type VitalsCardVariantProps } from "./vitals-card.variants"
import type { VitalsCardProps } from "./vitals-card.types"

function VitalsCard({
  className,
  variant = "default",
  size = "md",
  label = "Vitals",
  bpm: initialBpm = 72,
  spo2 = 98,
  temp,
  intervalMs = 1400,
  running: runningProp,
  defaultRunning = true,
  onRunningChange,
  ...props
}: VitalsCardProps & VitalsCardVariantProps) {
  const [internalRunning, setInternalRunning] = React.useState(defaultRunning)
  const running = runningProp ?? internalRunning
  const [bpm, setBpm] = React.useState(initialBpm)
  const bpmRef = React.useRef(initialBpm)
  const seenInitial = React.useRef(initialBpm)

  React.useEffect(() => {
    if (seenInitial.current !== initialBpm) {
      seenInitial.current = initialBpm
      bpmRef.current = initialBpm
      setBpm(initialBpm)
    }
  }, [initialBpm])

  React.useEffect(() => {
    if (!running || intervalMs <= 0) return
    const id = setInterval(() => {
      const drift = ((bpmRef.current * 7) % 5) - 2
      bpmRef.current = Math.min(120, Math.max(45, bpmRef.current + (drift === 0 ? 1 : drift)))
      setBpm(bpmRef.current)
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, running])

  const toggle = React.useCallback(() => {
    const next = !running
    if (runningProp === undefined) setInternalRunning(next)
    onRunningChange?.(next)
  }, [onRunningChange, running, runningProp])

  const inRange = bpm >= 60 && bpm <= 100
  const cells = [
    { id: "bpm", label: "Heart rate", value: `${Math.round(bpm)}`, unit: "bpm" },
    { id: "spo2", label: "SpO2", value: `${spo2}`, unit: "%" },
    ...(temp !== undefined
      ? [{ id: "temp", label: "Temp", value: temp.toFixed(1), unit: "°C" }]
      : []),
  ]

  return (
    <div
      data-slot="vitals-card"
      data-running={running || undefined}
      data-bpm={Math.round(bpm)}
      data-in-range={inRange || undefined}
      className={cn(vitalsCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex items-center gap-2 text-sm text-foreground">
          <Heartbeat
            size={16}
            weight="light"
            aria-hidden="true"
            className={cn("text-rx-rose", running && "s02-breathe")}
          />
          {label}
        </span>
        <span className="flex items-center gap-2">
          <span
            data-vitals-status=""
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border border-border/35 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              inRange ? "bg-rx-emerald/15 text-rx-emerald" : "bg-rx-amber/15 text-rx-amber",
            )}
          >
            <span
              aria-hidden
              className={cn("size-1.5 rounded-full", inRange ? "bg-rx-emerald" : "bg-rx-amber")}
            />
            {inRange ? "RESTING RANGE" : "ELEVATED"}
          </span>
          <button
            type="button"
            aria-label={running ? "Pause monitoring" : "Resume monitoring"}
            aria-pressed={running}
            onClick={toggle}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            {running ? (
              <Pause size={16} weight="light" aria-hidden="true" />
            ) : (
              <Play size={16} weight="light" aria-hidden="true" />
            )}
          </button>
        </span>
      </div>

      <EcgLine animated={running} label="ECG trace" size="sm" />

      <dl className={cn("grid gap-2", cells.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {cells.map((cell) => (
          <div
            key={cell.id}
            data-vitals-cell={cell.id}
            className="min-w-0 rounded-lg border border-border/35 bg-muted/40 px-2.5 py-2"
          >
            <dt className="text-xs text-muted-foreground">{cell.label}</dt>
            <dd className="mt-0.5 truncate font-dotmatrix text-xl text-foreground tabular-nums">
              {cell.id === "bpm" ? (
                <span
                  key={cell.value}
                  className="inline-block motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                >
                  {cell.value}
                </span>
              ) : (
                cell.value
              )}
              <span className="ml-1 text-xs text-muted-foreground">{cell.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export { VitalsCard }
