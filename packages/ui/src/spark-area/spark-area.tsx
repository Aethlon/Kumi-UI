import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import type { SparkTone } from "../sparkbar/sparkbar"

const toneVar: Record<SparkTone, string> = {
  brand: "var(--brand)",
  sky: "var(--rx-sky)",
  emerald: "var(--rx-emerald)",
  amber: "var(--rx-amber)",
  rose: "var(--rx-rose)",
  violet: "var(--rx-violet)",
  cyan: "var(--rx-cyan)",
  orange: "var(--rx-orange)",
  neutral: "var(--muted-foreground)",
}

const sparkAreaVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "h-8",
      md: "h-12",
      lg: "h-16",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type SparkAreaVariantProps = VariantProps<typeof sparkAreaVariants>

export interface SparkAreaProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect"
> {
  data: number[]
  labels?: string[]
  tone?: SparkTone
  formatValue?: (value: number) => string
  hideReadout?: boolean
  "aria-label"?: string
}

function SparkArea({
  data,
  labels,
  tone = "brand",
  formatValue,
  hideReadout = false,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: SparkAreaProps & SparkAreaVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!data || data.length === 0) {
    return (
      <div
        data-slot="spark-area"
        className={cn(
          sparkAreaVariants({ variant, size }),
          "flex items-center justify-center rounded-lg border border-border/35 bg-muted/40 text-xs font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No data.
      </div>
    )
  }

  const max = Math.max(...data, 0)
  const minValue = Math.min(...data, 0)
  const range = max - minValue || 1
  const fmt = formatValue ?? ((value: number) => value.toLocaleString())
  const point = (index: number) => ({
    x: data.length === 1 ? 50 : (index / (data.length - 1)) * 100,
    y: 30 - ((data[index] - minValue) / range) * 26,
  })
  const linePath = data
    .map((_, index) => {
      const p = point(index)
      return `${index === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    })
    .join(" ")
  const areaPath = `${linePath} L100 32 L0 32 Z`
  const activePoint = activeIndex !== null ? point(activeIndex) : null
  const lastIndex = data.length - 1

  return (
    <div
      data-slot="spark-area"
      data-active-index={activeIndex ?? undefined}
      className={cn(sparkAreaVariants({ variant, size }), className)}
      {...props}
    >
      <div className="relative h-full w-full">
        <svg
          role="img"
          aria-label={
            ariaLabel ??
            `Area sparkline, ${data.length} values from ${fmt(Math.min(...data))} to ${fmt(max)}`
          }
          viewBox="0 0 100 32"
          preserveAspectRatio="none"
          className={cn(
            "absolute inset-0 block h-full w-full transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:opacity-100",
            mounted ? "opacity-100" : "opacity-0",
          )}
        >
          <path d={areaPath} fill={toneVar[tone]} fillOpacity={0.14} stroke="none" />
          <path
            d={linePath}
            fill="none"
            stroke={toneVar[tone]}
            strokeWidth={1.6}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            opacity={mounted ? 1 : 0}
          />
          <line x1={0} y1={31.5} x2={100} y2={31.5} stroke="var(--border)" strokeWidth={0.5} vectorEffect="non-scaling-stroke" />
        </svg>
        {data.map((value, index) => {
          const p = point(index)
          const active = index === activeIndex
          return (
            <button
              key={index}
              type="button"
              data-point={index}
              data-active={active || undefined}
              aria-label={`${labels?.[index] ?? `Item ${index + 1}`}: ${fmt(value)}`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              style={{ left: `${p.x}%`, top: `${(p.y / 32) * 100}%` }}
              className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none"
            >
              <span
                aria-hidden
                className={cn(
                  "block rounded-full border transition-[opacity,background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  active
                    ? "size-2.5 scale-125 border-brand bg-background"
                    : index === lastIndex
                      ? "size-2 border-brand bg-brand"
                      : "size-2 border-transparent bg-transparent opacity-0",
                )}
                style={
                  active || index === lastIndex
                    ? { borderColor: toneVar[tone], backgroundColor: active ? "var(--background)" : toneVar[tone] }
                    : undefined
                }
              />
            </button>
          )
        })}
        {activePoint && activeIndex !== null ? (
          <span
            aria-hidden
            className="absolute top-0 bottom-0 w-px bg-border/70"
            style={{ left: `${activePoint.x}%` }}
          />
        ) : null}
      </div>
      {hideReadout ? null : (
        <p
          aria-live="polite"
          className="mt-1 font-dotmatrix text-xs font-normal text-muted-foreground tabular-nums"
        >
          {activeIndex !== null
            ? `${labels?.[activeIndex] ?? `Item ${activeIndex + 1}`}: ${fmt(data[activeIndex])}`
            : `Last ${fmt(data[lastIndex])}`}
        </p>
      )}
    </div>
  )
}

export { SparkArea, sparkAreaVariants }
export type { SparkTone }
