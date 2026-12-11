import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { pulseCardVariants, type PulseCardVariantProps } from "./pulse-card.variants"
import type { PulseCardProps, PulseCardStatus } from "./pulse-card.types"

const STATUS_META: Record<PulseCardStatus, { dot: string; word: string }> = {
  live: { dot: "bg-rx-emerald", word: "Live" },
  ok: { dot: "bg-rx-sky", word: "OK" },
  warn: { dot: "bg-rx-amber", word: "Needs attention" },
  down: { dot: "bg-rx-rose", word: "Down" },
}

function formatValue(value: number | string, decimals?: number) {
  if (typeof value === "string") return value
  if (!Number.isFinite(value)) return "—"
  const places =
    decimals ??
    (Number.isInteger(value) ? 0 : Math.min(4, String(value).split(".")[1]?.length ?? 0))
  return value.toLocaleString("en-US", {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  })
}

function PulseCard({
  className,
  variant = "default",
  size = "md",
  label,
  value,
  unit,
  decimals,
  status = "live",
  caption,
  pulsing: pulsingProp,
  defaultPulsing,
  onPulsingChange,
  hideToggle = false,
  ...props
}: PulseCardProps & PulseCardVariantProps) {
  const [internalPulsing, setInternalPulsing] = React.useState(defaultPulsing ?? status !== "down")
  const pulsing = pulsingProp ?? internalPulsing
  const meta = STATUS_META[status]
  const breathe = pulsing && status !== "down"

  const toggle = React.useCallback(() => {
    const next = !pulsing
    if (pulsingProp === undefined) setInternalPulsing(next)
    onPulsingChange?.(next)
  }, [onPulsingChange, pulsing, pulsingProp])

  return (
    <div
      data-slot="pulse-card"
      data-status={status}
      data-pulsing={breathe || undefined}
      className={cn(pulseCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex items-center gap-2 text-xs tracking-wide text-muted-foreground uppercase">
          <span
            aria-hidden="true"
            data-pulse-dot=""
            className={cn("size-2.5 rounded-full", meta.dot, breathe && "s02-breathe")}
          />
          {label}
        </span>
        {!hideToggle ? (
          <button
            type="button"
            aria-label={pulsing ? "Stop pulse" : "Start pulse"}
            aria-pressed={pulsing}
            onClick={toggle}
            className="inline-flex size-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
          >
            {pulsing ? (
              <Pause size={16} weight="light" aria-hidden="true" />
            ) : (
              <Play size={16} weight="light" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-baseline gap-x-2">
        <span
          key={String(value)}
          className="s02-pop-in font-dotmatrix text-4xl leading-none text-foreground tabular-nums"
        >
          {formatValue(value, decimals)}
        </span>
        {unit ? <span className="text-sm text-muted-foreground">{unit}</span> : null}
        <span data-pulse-status="" className="text-sm text-muted-foreground">
          {meta.word}
        </span>
      </div>

      {caption ? <span className="text-sm text-muted-foreground">{caption}</span> : null}
    </div>
  )
}

export { PulseCard }
