import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export type SparkDonutTone =
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "brand"
  | "neutral"

export interface SparkDonutSegment {
  id?: string
  label: string
  value: number
  tone?: SparkDonutTone
}

const toneVar: Record<SparkDonutTone, string> = {
  sky: "var(--rx-sky)",
  emerald: "var(--rx-emerald)",
  amber: "var(--rx-amber)",
  rose: "var(--rx-rose)",
  violet: "var(--rx-violet)",
  cyan: "var(--rx-cyan)",
  orange: "var(--rx-orange)",
  brand: "var(--brand)",
  neutral: "var(--muted-foreground)",
}

const toneDot: Record<SparkDonutTone, string> = {
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  brand: "bg-brand",
  neutral: "bg-muted-foreground",
}

const CYCLE: SparkDonutTone[] = ["sky", "emerald", "violet", "amber", "rose"]

const sparkDonutVariants = cva("w-fit", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type SparkDonutVariantProps = VariantProps<typeof sparkDonutVariants>

const sizeClass: Record<string, string> = {
  sm: "size-16",
  md: "size-24",
  lg: "size-32",
}

export interface SparkDonutProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  segments: SparkDonutSegment[]
  formatValue?: (value: number) => string
  totalLabel?: string
  showLegend?: boolean
  "aria-label"?: string
}

function SparkDonut({
  segments,
  formatValue,
  totalLabel = "Total",
  showLegend = false,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: SparkDonutProps & SparkDonutVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  const fmt = formatValue ?? ((value: number) => value.toLocaleString())
  const total = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0)
  const active = activeIndex !== null ? segments[activeIndex] : undefined

  if (!segments || segments.length === 0 || total <= 0) {
    return (
      <div
        data-slot="spark-donut"
        className={cn(
          sparkDonutVariants({ variant, size }),
          "flex items-center justify-center rounded-lg border border-border/35 bg-muted/40 text-xs font-normal text-muted-foreground",
          sizeClass[size ?? "md"],
          className,
        )}
        {...props}
      >
        No data.
      </div>
    )
  }

  let offset = 0
  const arcs = segments.map((segment, index) => {
    const pct = (Math.max(0, segment.value) / total) * 100
    const tone = segment.tone ?? CYCLE[index % CYCLE.length]
    const gap = segments.length > 1 && pct > 2 ? 1.2 : 0
    const arc = { segment, index, pct, tone, start: offset, length: Math.max(0, pct - gap) }
    offset += pct
    return arc
  })

  const summary = segments
    .map((segment) => `${segment.label} ${Math.round((Math.max(0, segment.value) / total) * 100)}%`)
    .join(", ")

  const donut = (
    <div className={cn("relative shrink-0", sizeClass[size ?? "md"])}>
      <svg
        role="img"
        aria-label={ariaLabel ?? `Donut chart: ${summary}`}
        viewBox="0 0 42 42"
        className={cn(
          "block h-full w-full transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:opacity-100",
          mounted ? "opacity-100" : "opacity-0",
        )}
      >
        <circle cx={21} cy={21} r={16} fill="none" stroke="var(--muted)" strokeWidth={6} />
        <g transform="rotate(-90 21 21)">
          {arcs.map((arc) => {
            const isActive = arc.index === activeIndex
            return (
              <circle
                key={arc.segment.id ?? arc.segment.label}
                data-segment={arc.segment.id ?? arc.segment.label}
                data-active={isActive || undefined}
                cx={21}
                cy={21}
                r={16}
                fill="none"
                stroke={toneVar[arc.tone]}
                strokeWidth={isActive ? 7 : 6}
                pathLength={100}
                strokeDasharray={`${arc.length} ${100 - arc.length}`}
                strokeDashoffset={-arc.start}
                tabIndex={0}
                role="img"
                aria-label={`${arc.segment.label}: ${fmt(arc.segment.value)}, ${Math.round(arc.pct)}%`}
                className={cn(
                  "cursor-pointer transition-[stroke-width,opacity] duration-200 ease-[var(--ease-snappy)] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-1 motion-reduce:transition-none",
                  activeIndex === null || isActive ? "opacity-100" : "opacity-35",
                )}
                onMouseEnter={() => setActiveIndex(arc.index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(arc.index)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(arc.index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    setActiveIndex(arc.index)
                  }
                }}
              />
            )
          })}
        </g>
      </svg>
      <div
        aria-live="polite"
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-2 text-center"
      >
        <span
          key={active ? active.label : "total"}
          className="max-w-full truncate font-dotmatrix text-sm font-normal text-foreground tabular-nums motion-safe:animate-[s02-fade-in_200ms_var(--ease-snappy)_both]"
        >
          {active ? fmt(active.value) : fmt(total)}
        </span>
        <span className="max-w-full truncate text-xs font-normal text-muted-foreground">
          {active
            ? `${active.label} · ${Math.round((Math.max(0, active.value) / total) * 100)}%`
            : totalLabel}
        </span>
      </div>
    </div>
  )

  return (
    <div
      data-slot="spark-donut"
      data-active-label={active?.label}
      className={cn(
        sparkDonutVariants({ variant, size }),
        "flex flex-wrap items-center gap-3",
        className,
      )}
      {...props}
    >
      {donut}
      {showLegend ? (
        <ul aria-label="Legend" className="s02-list-in flex flex-col gap-1">
          {arcs.map((arc) => (
            <li key={arc.segment.id ?? arc.segment.label}>
              <button
                type="button"
                aria-pressed={arc.index === activeIndex}
                onMouseEnter={() => setActiveIndex(arc.index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(arc.index)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(arc.index)}
                className="flex min-h-11 items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-normal text-foreground transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] active:bg-accent/60 motion-reduce:transition-none"
              >
                <span aria-hidden className={cn("size-2 rounded-full", toneDot[arc.tone])} />
                {arc.segment.label}
                <span className="font-dotmatrix text-muted-foreground tabular-nums">
                  {Math.round(arc.pct)}%
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { SparkDonut, sparkDonutVariants }
