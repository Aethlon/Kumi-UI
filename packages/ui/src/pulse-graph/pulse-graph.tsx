import * as React from "react"
import { HeartbeatIcon as Heartbeat, PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { pulseGraphVariants, type PulseGraphVariantProps } from "./pulse-graph.variants"
import type { PulseGraphProps } from "./pulse-graph.types"

const W = 560
const H = 160
const PAD = 12
const PATTERN = [0.32, 0.3, 0.36, 0.3, 0.58, 0.3, 0.24, 0.42, 1, 0.38, 0.3, 0.32]

function defaultSignal(count = 56) {
  return Array.from({ length: count }, (_, index) => PATTERN[index % PATTERN.length])
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0))
}

function PulseGraph({
  className,
  variant = "default",
  size = "md",
  title = "Pulse",
  data,
  bpm = 72,
  running: runningProp,
  defaultRunning = true,
  onRunningChange,
  animated = true,
  showToggle = true,
  children,
  ...props
}: PulseGraphProps & PulseGraphVariantProps) {
  const [internalRunning, setInternalRunning] = React.useState(defaultRunning)
  const [phase, setPhase] = React.useState(0)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  const running = runningProp ?? internalRunning
  const motionAllowed = animated && !reducedMotion

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", update)
      return () => query.removeEventListener("change", update)
    }
    return undefined
  }, [])

  React.useEffect(() => {
    if (!running || !motionAllowed) return undefined
    const timer = window.setInterval(() => setPhase((value) => value + 1), 160)
    return () => window.clearInterval(timer)
  }, [running, motionAllowed])

  const signal = React.useMemo(() => {
    const source = data?.length ? data.map(clamp01) : defaultSignal()
    if (!running || !motionAllowed || source.length < 2) return source
    const shift = phase % source.length
    return [...source.slice(shift), ...source.slice(0, shift)]
  }, [data, phase, running, motionAllowed])

  const coords = signal.map((value, index) => {
    const x = signal.length > 1 ? PAD + (index / (signal.length - 1)) * (W - PAD * 2) : W / 2
    const y = H - PAD - value * (H - PAD * 2)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })

  const peak = signal.length ? Math.max(...signal) : 0
  const avg = signal.length ? signal.reduce((sum, value) => sum + value, 0) / signal.length : 0

  const setRunning = (next: boolean) => {
    setInternalRunning(next)
    onRunningChange?.(next)
  }

  return (
    <div
      data-slot="pulse-graph"
      data-running={running && motionAllowed ? "true" : "false"}
      className={cn("s02-pop-in", pulseGraphVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Heartbeat size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          <span className="truncate">{title}</span>
          <span
            aria-hidden
            className={cn(
              "size-2 shrink-0 rounded-full bg-rx-emerald",
              running && motionAllowed && "s02-breathe",
            )}
          />
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {bpm} BPM - {running ? "RUNNING" : "PAUSED"}
        </p>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${title} signal at ${bpm} beats per minute, ${running ? "running" : "paused"}`}
        className="h-36 w-full sm:h-40"
      >
        <title>{`${title}: ${bpm} BPM`}</title>
        {[0.33, 0.66].map((ratio) => (
          <line
            key={ratio}
            x1={PAD}
            x2={W - PAD}
            y1={H * ratio}
            y2={H * ratio}
            stroke="var(--border)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <polyline
          points={coords.join(" ")}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          PEAK {peak.toFixed(2)} - AVG {avg.toFixed(2)}
          {reducedMotion ? " - MOTION REDUCED" : ""}
        </p>
        {showToggle ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
            aria-label={running ? "Pause pulse" : "Run pulse"}
            aria-pressed={running || undefined}
            onClick={() => setRunning(!running)}
          >
            {running ? <Pause size={16} weight="light" aria-hidden /> : <Play size={16} weight="light" aria-hidden />}
            {running ? "Pause" : "Run"}
          </Button>
        ) : null}
      </div>

      {children}
    </div>
  )
}

export { PulseGraph }
