import * as React from "react"

import { cn } from "@kumi/utils"

import { errorRateBarVariants, errorRateVariants, type ErrorRateVariantProps } from "./error-rate.variants"
import type { ErrorRateProps } from "./error-rate.types"

function defaultFormatValue(value: number) {
  const rounded = Number(value.toFixed(2))
  return Number.isFinite(rounded) ? String(rounded) : "0"
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/*
 * ErrorRate — a quiet metric card that stays almost empty until errors spike.
 * Below-threshold periods are tiny baseline ticks; periods at/above the
 * threshold grow as thin rose candles, so the breaches read at a glance.
 */
function ErrorRate({
  label = "Error rate",
  value,
  unit = "%",
  scopeLabel = "5xx",
  points,
  threshold = 1,
  breaches,
  windowMinutes = 60,
  formatValue = defaultFormatValue,
  className,
  variant,
  size,
  ...props
}: ErrorRateProps & ErrorRateVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const values = React.useMemo(
    () => (points ?? []).map((point) => (Number.isFinite(point) ? Math.max(0, point) : 0)),
    [points],
  )
  const count = values.length
  const safeThreshold = Number.isFinite(threshold) ? Math.max(0, threshold) : 1
  const safeWindow = Number.isFinite(windowMinutes) ? Math.max(0, Math.round(windowMinutes)) : 60
  const headline = Number.isFinite(value) ? Math.max(0, value) : 0

  const maxPoint = count ? Math.max(...values) : 0
  const scaleMax = Math.max(maxPoint, safeThreshold) || 1
  const thresholdPct = clamp((safeThreshold / scaleMax) * 100, 0, 100)

  const computedBreaches = values.filter((point) => point >= safeThreshold).length
  const breachCount =
    breaches !== undefined && Number.isFinite(breaches)
      ? Math.max(0, Math.floor(breaches))
      : computedBreaches

  const formattedValue = formatValue(headline)
  const thresholdText = `${defaultFormatValue(safeThreshold)}${unit}`

  const activeValue = activeIndex !== null ? values[activeIndex] : undefined
  const activeAgoMinutes =
    activeIndex === null || count <= 1
      ? 0
      : Math.round(((count - 1 - activeIndex) / (count - 1)) * safeWindow)
  const activeCenterPct = activeIndex !== null && count ? ((activeIndex + 0.5) / count) * 100 : 50
  const tooltipText =
    activeValue !== undefined
      ? `${activeValue.toFixed(2)}${unit} errors · ${activeAgoMinutes === 0 ? "now" : `${activeAgoMinutes}m ago`}`
      : undefined

  const summary = `${label}: ${formattedValue}${unit}, ${breachCount} of ${count} periods above ${thresholdText}${
    count ? `, peak ${defaultFormatValue(maxPoint)}${unit}` : ""
  }`

  function scrubToClientX(clientX: number, rectLeft: number, rectWidth: number) {
    if (count < 2 || rectWidth <= 0) return
    const ratio = clamp((clientX - rectLeft) / rectWidth, 0, 1)
    setActiveIndex(Math.round(ratio * (count - 1)))
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!count) return
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((current) => (current === null ? 0 : Math.min(count - 1, current + 1)))
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((current) => (current === null ? count - 1 : Math.max(0, current - 1)))
    } else if (event.key === "Home") {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActiveIndex(count - 1)
    }
  }

  return (
    <div
      data-slot="error-rate"
      className={cn(errorRateVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 truncate font-normal text-foreground">{label}</p>
        <p className="shrink-0 font-normal text-muted-foreground">{scopeLabel}</p>
      </div>

      <div>
        <p className="flex items-baseline gap-1">
          <span
            className={cn(
              "font-normal text-foreground tabular-nums",
              size === "sm" ? "text-3xl" : "text-4xl",
            )}
          >
            {formattedValue}
          </span>
          <span className="font-normal text-muted-foreground">{unit}</span>
        </p>
        <p className="mt-1 font-normal text-muted-foreground">
          Above {thresholdText} in {breachCount} period{breachCount === 1 ? "" : "s"}
        </p>
      </div>

      <div
        role="img"
        aria-label={summary}
        tabIndex={count ? 0 : -1}
        data-active-index={activeIndex ?? undefined}
        onKeyDown={onKeyDown}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          scrubToClientX(event.clientX, rect.left, rect.width)
        }}
        onPointerDown={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          scrubToClientX(event.clientX, rect.left, rect.width)
        }}
        onMouseLeave={() => setActiveIndex(null)}
        className="relative h-24 w-full cursor-crosshair touch-pan-y rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {count ? (
          <div
            aria-hidden
            data-slot-threshold
            className="pointer-events-none absolute inset-x-0"
            style={{ bottom: `${thresholdPct}%` }}
          >
            <div className="border-t border-dashed border-foreground/30" />
            <span
              className={cn(
                "absolute top-0 right-0 font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums",
                thresholdPct > 90 ? "translate-y-1" : "-translate-y-full",
              )}
            >
              {thresholdText}
            </span>
          </div>
        ) : null}

        <div aria-hidden className="absolute inset-x-0 bottom-0 border-t border-border/50" />

        <div aria-hidden className="absolute inset-0 flex items-end gap-[2px]">
          {values.map((point, index) => {
            const isBreach = point >= safeThreshold
            const tone = isBreach ? "breach" : point > 0 ? "tick" : "empty"
            const isActive = index === activeIndex
            return (
              <div
                key={index}
                data-index={index}
                data-breach={isBreach || undefined}
                className="flex h-full flex-1 items-end justify-center"
                onMouseEnter={() => setActiveIndex(index)}
                onPointerEnter={() => setActiveIndex(index)}
              >
                <span
                  data-tone={tone}
                  className={cn(
                    errorRateBarVariants({ tone }),
                    mounted ? "scale-y-100" : "scale-y-0",
                    isActive && isBreach && "brightness-125",
                    isActive && tone === "tick" && "bg-foreground/60",
                  )}
                  style={
                    isBreach
                      ? {
                          height: `${Math.max((point / scaleMax) * 100, 4)}%`,
                          transitionDelay: `${Math.min(index * 10, 400)}ms`,
                        }
                      : { transitionDelay: `${Math.min(index * 10, 400)}ms` }
                  }
                />
              </div>
            )
          })}
        </div>

        {activeIndex !== null && count ? (
          <div
            aria-hidden
            data-crosshair
            className="pointer-events-none absolute inset-y-0 w-px bg-foreground/35"
            style={{ left: `${activeCenterPct}%` }}
          />
        ) : null}

        {tooltipText !== undefined ? (
          <div
            role="tooltip"
            aria-live="polite"
            data-slot-tooltip
            className="pointer-events-none absolute top-1 z-10 rounded-md bg-foreground px-2 py-1 font-dotmatrix text-xs whitespace-nowrap text-background tabular-nums shadow-[var(--shadow-card)]"
            style={{
              left: `${activeCenterPct}%`,
              transform:
                activeCenterPct < 16
                  ? "translateX(0)"
                  : activeCenterPct > 84
                    ? "translateX(-100%)"
                    : "translateX(-50%)",
            }}
          >
            {tooltipText}
          </div>
        ) : null}
      </div>

      <div
        aria-hidden
        className="flex items-center justify-between font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums"
      >
        <span>{safeWindow}m ago</span>
        <span>now</span>
      </div>
    </div>
  )
}

export { ErrorRate }
