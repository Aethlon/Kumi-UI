import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { telemetryStripVariants, type TelemetryStripVariantProps } from "./telemetry-strip.variants"
import type { TelemetryChannel, TelemetryStripProps } from "./telemetry-strip.types"

const DEFAULT_CHANNELS: TelemetryChannel[] = [
  { id: "cpu", label: "CPU", value: 42, unit: "%", min: 5, max: 95 },
  { id: "mem", label: "Memory", value: 61, unit: "%", min: 10, max: 95 },
  { id: "net", label: "Network", value: 18, unit: "Mb/s", min: 0, max: 200 },
]

function clampChannel(channel: TelemetryChannel, value: number) {
  let next = value
  if (channel.min !== undefined) next = Math.max(channel.min, next)
  if (channel.max !== undefined) next = Math.min(channel.max, next)
  return next
}

function walkStep(tick: number, index: number) {
  return ((tick * 3 + index * 2) % 5) - 2
}

function TelemetryStrip({
  className,
  variant = "default",
  size = "md",
  channels = DEFAULT_CHANNELS,
  intervalMs = 1200,
  running: runningProp,
  defaultRunning = true,
  onRunningChange,
  onTick,
  ...props
}: TelemetryStripProps & TelemetryStripVariantProps) {
  const [internalRunning, setInternalRunning] = React.useState(defaultRunning)
  const running = runningProp ?? internalRunning
  const [values, setValues] = React.useState<number[]>(() => channels.map((c) => c.value))
  const [tick, setTick] = React.useState(0)
  const channelsRef = React.useRef(channels)
  channelsRef.current = channels
  const onTickRef = React.useRef(onTick)
  onTickRef.current = onTick
  const valuesRef = React.useRef(values)
  const tickRef = React.useRef(0)

  /* Re-seed when the channel set itself changes. */
  const signature = channels.map((c) => `${c.id}:${c.value}`).join("|")
  const seenSignature = React.useRef(signature)
  React.useEffect(() => {
    if (seenSignature.current !== signature) {
      seenSignature.current = signature
      const seeded = channelsRef.current.map((c) => c.value)
      valuesRef.current = seeded
      tickRef.current = 0
      setValues(seeded)
      setTick(0)
    }
  }, [signature])

  React.useEffect(() => {
    if (!running || intervalMs <= 0) return
    const id = setInterval(() => {
      tickRef.current += 1
      const nextTick = tickRef.current
      const nextValues = channelsRef.current.map((channel, index) =>
        clampChannel(channel, (valuesRef.current[index] ?? channel.value) + walkStep(nextTick, index)),
      )
      valuesRef.current = nextValues
      setValues(nextValues)
      setTick(nextTick)
      onTickRef.current?.(nextValues, nextTick)
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, running])

  const toggle = React.useCallback(() => {
    const next = !running
    if (runningProp === undefined) setInternalRunning(next)
    onRunningChange?.(next)
  }, [onRunningChange, running, runningProp])

  return (
    <div
      data-slot="telemetry-strip"
      data-running={running || undefined}
      className={cn(telemetryStripVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-[8.5rem] flex-1 flex-col gap-1 px-2 py-1">
        <span className="flex items-center gap-2 text-xs tracking-wide text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            data-telemetry-dot=""
            className={cn(
              "size-2 rounded-full",
              running ? "bg-rx-emerald" : "bg-muted-foreground",
              running && "s02-breathe",
            )}
          />
          {running ? "Live" : "Paused"}
        </span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {`TICK ${String(tick).padStart(4, "0")}`}
        </span>
        <button
          type="button"
          aria-label={running ? "Pause updates" : "Resume updates"}
          aria-pressed={running}
          onClick={toggle}
          className="mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-md border border-border/35 bg-background px-2 py-1 text-sm text-foreground transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          {running ? (
            <Pause size={16} weight="light" aria-hidden="true" />
          ) : (
            <Play size={16} weight="light" aria-hidden="true" />
          )}
          {running ? "Pause" : "Resume"}
        </button>
      </div>

      {channels.map((channel, index) => {
        const value = values[index] ?? channel.value
        const decimals = channel.decimals ?? 0
        const formatted = value.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
        return (
          <div
            key={channel.id}
            data-telemetry-channel={channel.id}
            className="min-w-[8.5rem] flex-1 border-border/35 px-2 py-1 sm:border-l"
          >
            <span className="block text-xs tracking-wide text-muted-foreground uppercase">
              {channel.label}
            </span>
            <span className="mt-0.5 block font-dotmatrix text-xl text-foreground tabular-nums">
              {/* Keyed fade: each ticked value settles in instead of snapping (§3). */}
              <span key={formatted} className="s02-overlay-in inline-block motion-reduce:animate-none">
                {formatted}
              </span>
              {channel.unit ? (
                <span className="ml-1 text-xs text-muted-foreground">{channel.unit}</span>
              ) : null}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export { TelemetryStrip }
