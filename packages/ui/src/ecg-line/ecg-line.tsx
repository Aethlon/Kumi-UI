import { cn } from "@kumi/utils"

import { ecgLineVariants, type EcgLineVariantProps } from "./ecg-line.variants"
import type { EcgLineProps, EcgLineTone } from "./ecg-line.types"

const TONE_STROKE: Record<EcgLineTone, string> = {
  rose: "var(--rx-rose)",
  emerald: "var(--rx-emerald)",
  brand: "var(--brand)",
  amber: "var(--rx-amber)",
  sky: "var(--rx-sky)",
}

/* Scoped sweep: a bright segment travels the trace. Motion-safe only — the
   class is never applied under reduced motion, and the keyframes park there too. */
const SWEEP_CSS = `
@keyframes kumi-ecg-sweep { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -100; } }
.kumi-ecg-line-sweep { stroke-dasharray: 26 74; animation: kumi-ecg-sweep 2.8s linear infinite; }
@keyframes kumi-ecg-draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
.kumi-ecg-line-draw { stroke-dasharray: 100; animation: kumi-ecg-draw 0.8s var(--ease-smooth, ease-out) both; }
@media (prefers-reduced-motion: reduce) { .kumi-ecg-line-sweep { animation: none; } .kumi-ecg-line-draw { animation: none; stroke-dasharray: none; } }
`

const WIDTH = 300
const HEIGHT = 64
const BASELINE = 34
const COMPLEXES = 3

function ecgPath() {
  const segment = WIDTH / COMPLEXES
  const points: Array<[number, number]> = []
  for (let i = 0; i < COMPLEXES; i++) {
    const x0 = i * segment
    points.push(
      [x0, BASELINE],
      [x0 + 14, BASELINE],
      [x0 + 20, BASELINE - 4],
      [x0 + 26, BASELINE],
      [x0 + 32, BASELINE + 4],
      [x0 + 38, BASELINE],
      [x0 + 44, BASELINE + 2],
      [x0 + 48, BASELINE - 22],
      [x0 + 52, BASELINE + 8],
      [x0 + 58, BASELINE],
      [x0 + 72, BASELINE - 5],
      [x0 + 86, BASELINE],
    )
  }
  points.push([WIDTH, BASELINE])
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ")
}

function EcgLine({
  className,
  variant = "default",
  size = "md",
  label = "ECG trace",
  tone = "rose",
  animated = true,
  showGrid = true,
  ...props
}: EcgLineProps & EcgLineVariantProps) {
  const sweep = animated
  const stroke = TONE_STROKE[tone]
  const d = ecgPath()
  const gridX = Array.from({ length: 11 }, (_, i) => i * 30)
  const gridY = Array.from({ length: 3 }, (_, i) => 16 + i * 16)

  return (
    <div
      data-slot="ecg-line"
      data-animated={sweep || undefined}
      data-tone={tone}
      className={cn(ecgLineVariants({ variant, size }), className)}
      {...props}
    >
      <style>{SWEEP_CSS}</style>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {showGrid ? (
          <g stroke="var(--border)" strokeWidth={0.5} opacity={0.55} aria-hidden="true">
            {gridX.map((x) => (
              <line key={`x${x}`} x1={x} y1={0} x2={x} y2={HEIGHT} />
            ))}
            {gridY.map((y) => (
              <line key={`y${y}`} x1={0} y1={y} x2={WIDTH} y2={y} />
            ))}
          </g>
        ) : null}
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          className="kumi-ecg-line-draw"
          opacity={sweep ? 0.35 : 1}
        />
        {sweep ? (
          <path
            d={d}
            data-ecg-sweep=""
            fill="none"
            stroke={stroke}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
            className="kumi-ecg-line-sweep"
          />
        ) : null}
      </svg>
    </div>
  )
}

export { EcgLine }
