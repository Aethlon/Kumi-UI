import { cn } from "@kumi/utils"

import { heartbeatLineVariants, type HeartbeatLineVariantProps } from "./heartbeat-line.variants"
import type { HeartbeatLineProps, HeartbeatLineTone } from "./heartbeat-line.types"

const TONE_STROKE: Record<HeartbeatLineTone, string> = {
  rose: "var(--rx-rose)",
  emerald: "var(--rx-emerald)",
  brand: "var(--brand)",
  amber: "var(--rx-amber)",
  sky: "var(--rx-sky)",
}

/* Scoped sweep, motion-safe only (see ecg-line for the same contract). */
const SWEEP_CSS = `
@keyframes kumi-heartbeat-sweep { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -100; } }
.kumi-heartbeat-line-sweep { stroke-dasharray: 22 78; animation: kumi-heartbeat-sweep 2.2s linear infinite; }
@media (prefers-reduced-motion: reduce) { .kumi-heartbeat-line-sweep { animation: none; } }
`

const WIDTH = 300
const HEIGHT = 68
const BASELINE = 38

function heartbeatPath(beats: number) {
  const count = Math.max(1, Math.min(6, Math.round(beats) || 1))
  const segment = WIDTH / count
  const points: Array<[number, number]> = []
  for (let i = 0; i < count; i++) {
    const x0 = i * segment
    const spikeX = x0 + segment * 0.42
    points.push(
      [x0, BASELINE],
      [x0 + segment * 0.18, BASELINE],
      [x0 + segment * 0.26, BASELINE - 5],
      [x0 + segment * 0.34, BASELINE],
      [spikeX - segment * 0.05, BASELINE + 3],
      [spikeX, BASELINE - 26],
      [spikeX + segment * 0.06, BASELINE + 9],
      [x0 + segment * 0.62, BASELINE],
      [x0 + segment * 0.78, BASELINE - 6],
      [x0 + segment * 0.9, BASELINE],
    )
  }
  points.push([WIDTH, BASELINE])
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ")
}

function HeartbeatLine({
  className,
  variant = "default",
  size = "md",
  label = "Heartbeat trace",
  tone = "rose",
  beats = 3,
  animated = true,
  ...props
}: HeartbeatLineProps & HeartbeatLineVariantProps) {
  const sweep = animated
  const stroke = TONE_STROKE[tone]
  const d = heartbeatPath(beats)
  const clampedBeats = Math.max(1, Math.min(6, Math.round(beats) || 1))

  return (
    <div
      data-slot="heartbeat-line"
      data-animated={sweep || undefined}
      data-tone={tone}
      data-beats={clampedBeats}
      className={cn(heartbeatLineVariants({ variant, size }), className)}
      {...props}
    >
      <style>{SWEEP_CSS}</style>
      <span className="sr-only">
        {`${clampedBeats} ${clampedBeats === 1 ? "beat" : "beats"}${sweep ? ", sweeping" : ", held"}`}
      </span>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={sweep ? 0.35 : 1}
          className="transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
        />
        {sweep ? (
          <path
            d={d}
            data-heartbeat-sweep=""
            fill="none"
            stroke={stroke}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
            className="kumi-heartbeat-line-sweep"
          />
        ) : null}
      </svg>
    </div>
  )
}

export { HeartbeatLine }
