import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { lineChartVariants, type LineChartVariantProps } from "./line-chart.variants"
import type { LineChartDatum, LineChartProps } from "./line-chart.types"

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--brand)",
  "var(--rx-cyan)",
  "var(--rx-orange)",
] as const

function colorAt(datum: LineChartDatum, index: number) {
  return datum.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

function niceCeil(value: number) {
  if (!Number.isFinite(value) || value <= 0) return 1
  const power = 10 ** Math.floor(Math.log10(value))
  const scaled = value / power
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10
  return step * power
}

const W = 320
const H = 190
const PAD_L = 36
const PAD_R = 12
const PAD_T = 14
const PAD_B = 30

function LineChart({
  data,
  title,
  ariaLabel,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  variant,
  size,
  className,
  children,
  ...props
}: LineChartProps & LineChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const maxNice = niceCeil(Math.max(0, ...data.map((datum) => datum.value)))
  const plotW = W - PAD_L - PAD_R
  const plotH = H - PAD_T - PAD_B
  const xAt = (index: number) =>
    PAD_L + (data.length <= 1 ? plotW / 2 : (index / (data.length - 1)) * plotW)
  const yAt = (value: number) => PAD_T + plotH - (Math.max(0, value) / maxNice) * plotH
  const linePath = data
    .map((datum, index) => `${index === 0 ? "M" : "L"}${xAt(index).toFixed(1)} ${yAt(datum.value).toFixed(1)}`)
    .join(" ")
  const ticks = [0, 0.5, 1].map((fraction) => fraction * maxNice)
  const labelEvery = data.length <= 8 ? 1 : Math.ceil(data.length / 6)
  const active = highlighted !== null ? data[highlighted] : undefined
  const last = data[data.length - 1]
  const readout = active
    ? `${active.label} · ${formatValue(active.value)}`
    : last
      ? `${data.length} POINTS · LAST ${formatValue(last.value)}`
      : ""
  const label = ariaLabel ?? (title ? `${title} line chart. ${readout}` : `Line chart. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="line-chart"
      data-highlighted-index={highlighted ?? undefined}
      data-mounted={mounted || undefined}
      className={cn(lineChartVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            <span key={readout} className="s02-pop-in inline-block motion-reduce:animate-none">
              {readout}
            </span>
          </p>
        </div>
      ) : null}
      {children}
      {data.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            data-slot="line-chart-svg"
          >
            {ticks.map((tick) => {
              const y = yAt(tick)
              return (
                <g key={tick}>
                  <line
                    x1={PAD_L}
                    x2={W - PAD_R}
                    y1={y}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth={tick === 0 ? 1 : 0.6}
                    opacity={tick === 0 ? 1 : 0.55}
                  />
                  <text
                    x={PAD_L - 6}
                    y={y + 3}
                    textAnchor="end"
                    fontSize={8.5}
                    className="fill-muted-foreground font-dotmatrix"
                  >
                    {formatValue(tick)}
                  </text>
                </g>
              )
            })}
            {highlighted !== null ? (
              <line
                x1={xAt(highlighted)}
                x2={xAt(highlighted)}
                y1={PAD_T}
                y2={PAD_T + plotH}
                stroke="var(--muted-foreground)"
                strokeWidth={0.8}
                strokeDasharray="3 3"
                opacity={0.7}
              />
            ) : null}
            {data.length > 1 ? (
              <path
                d={linePath}
                fill="none"
                stroke={colorAt(data[0], 0)}
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={mounted ? 0 : 1}
                style={{ transition: "stroke-dashoffset 300ms var(--ease-smooth)" }}
                className="motion-reduce:transition-none"
              />
            ) : null}
            {data.map((datum, index) => {
              const isActive = highlighted === index
              const dimmed = highlighted !== null && !isActive
              return (
                <g
                  key={`${datum.label}-${index}`}
                  data-point={index}
                  data-highlighted={isActive || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${datum.label}: ${formatValue(datum.value)}`}
                  onMouseOver={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  opacity={dimmed ? 0.45 : 1}
                >
                  <circle cx={xAt(index)} cy={yAt(datum.value)} r={11} fill="transparent" />
                  <circle
                    cx={xAt(index)}
                    cy={yAt(datum.value)}
                    r={isActive ? 5 : 3.5}
                    fill={colorAt(datum, index)}
                    stroke="var(--card)"
                    strokeWidth={1.5}
                    className="motion-safe:transition-[r] motion-safe:duration-200 motion-safe:ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                  {isActive ? (
                    <text
                      x={xAt(index)}
                      y={yAt(datum.value) - 10}
                      textAnchor="middle"
                      fontSize={8.5}
                      className="fill-foreground font-dotmatrix"
                    >
                      {formatValue(datum.value)}
                    </text>
                  ) : null}
                </g>
              )
            })}
            {data.map((datum, index) =>
              index % labelEvery === 0 ? (
                <text
                  key={`${datum.label}-${index}`}
                  x={xAt(index)}
                  y={H - 10}
                  textAnchor="middle"
                  fontSize={8.5}
                  className="fill-muted-foreground font-dotmatrix"
                >
                  {truncate(datum.label, 10)}
                </text>
              ) : null,
            )}
          </svg>
          <ul className="sr-only">
            {data.map((datum, index) => (
              <li key={`${datum.label}-${index}`}>
                {datum.label}: {formatValue(datum.value)}
              </li>
            ))}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Line chart legend">
              {data.map((datum, index) => (
                <button
                  key={`${datum.label}-${index}`}
                  type="button"
                  data-highlighted={highlighted === index || undefined}
                  aria-pressed={highlighted === index}
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
                >
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: colorAt(datum, index) }}
                  />
                  <span className="truncate">{truncate(datum.label, 18)}</span>
                  <span className="font-dotmatrix">{formatValue(datum.value)}</span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { LineChart }
