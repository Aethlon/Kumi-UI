import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export type SparkTone =
  | "brand"
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "neutral"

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

const sparkbarVariants = cva("w-full", {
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

export type SparkbarVariantProps = VariantProps<typeof sparkbarVariants>

export interface SparkbarProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect"
> {
  data: number[]
  labels?: string[]
  tone?: SparkTone
  formatValue?: (value: number) => string
  /** Hide the hovered-bar readout line under the chart. */
  hideReadout?: boolean
  "aria-label"?: string
}

function Sparkbar({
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
}: SparkbarProps & SparkbarVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [mounted, setMounted] = React.useState(false)
  const [settled, setSettled] = React.useState(false)
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  React.useEffect(() => {
    if (!mounted) return
    const timer = window.setTimeout(() => setSettled(true), 400)
    return () => window.clearTimeout(timer)
  }, [mounted])

  if (!data || data.length === 0) {
    return (
      <div
        data-slot="sparkbar"
        className={cn(
          sparkbarVariants({ variant, size }),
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
  const barWidth = 100 / data.length
  const gap = Math.min(1.2, barWidth * 0.28)
  const fmt = formatValue ?? ((value: number) => value.toLocaleString())
  const activeValue = activeIndex !== null ? data[activeIndex] : undefined
  const activeLabel =
    activeIndex !== null ? (labels?.[activeIndex] ?? `Item ${activeIndex + 1}`) : null

  return (
    <div
      data-slot="sparkbar"
      data-active-index={activeIndex ?? undefined}
      data-mounted={mounted || undefined}
      className={cn(sparkbarVariants({ variant, size }), className)}
      {...props}
    >
      <svg
        role="img"
        aria-label={
          ariaLabel ??
          `Bar sparkline, ${data.length} values from ${fmt(Math.min(...data))} to ${fmt(max)}`
        }
        viewBox="0 0 100 32"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <line x1={0} y1={31.5} x2={100} y2={31.5} stroke="var(--border)" strokeWidth={0.5} vectorEffect="non-scaling-stroke" />
        {data.map((value, index) => {
          const height = Math.max(1.5, ((value - minValue) / range) * 28)
          const y = 31 - height
          const active = index === activeIndex
          return (
            <g key={index}>
              <rect
                data-bar={index}
                data-active={active || undefined}
                x={(index * barWidth + gap / 2).toFixed(2)}
                y={y.toFixed(2)}
                width={Math.max(0.4, barWidth - gap).toFixed(2)}
                height={height.toFixed(2)}
                rx={0.6}
                fill={toneVar[tone]}
                fillOpacity={activeIndex === null ? 0.85 : active ? 1 : 0.4}
                tabIndex={0}
                role="img"
                aria-label={`${labels?.[index] ?? `Item ${index + 1}`}: ${fmt(value)}`}
                style={{
                  transform: mounted ? "scaleY(1)" : "scaleY(0)",
                  transformBox: "fill-box",
                  transformOrigin: "bottom",
                  transitionDelay: settled ? "0ms" : `${Math.min(index * 30, 210)}ms`,
                }}
                className="origin-bottom cursor-pointer transition-[fill-opacity,transform] duration-300 ease-[var(--ease-smooth)] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-0 motion-reduce:transition-none motion-reduce:[transform:none]"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                onPointerDown={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              />
              {/* Full-height touch slot so a short bar still has a 44px-tall
                  target; the visible rect above keeps the only tab stop. */}
              <rect
                data-bar-hit={index}
                aria-hidden
                x={(index * barWidth).toFixed(2)}
                y={0}
                width={barWidth.toFixed(2)}
                height={32}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onPointerDown={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              />
            </g>
          )
        })}
      </svg>
      {hideReadout ? null : (
        <p
          aria-live="polite"
          className="mt-1 font-dotmatrix text-xs font-normal text-muted-foreground tabular-nums"
        >
          {activeIndex !== null && activeValue !== undefined
            ? `${activeLabel}: ${fmt(activeValue)}`
            : `Peak ${fmt(max)}`}
        </p>
      )}
    </div>
  )
}

export { Sparkbar, sparkbarVariants }
