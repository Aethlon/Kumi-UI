import { MinusIcon as Minus, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

import { signalCardVariants, type SignalCardVariantProps } from "./signal-card.variants"
import type { SignalCardProps, SignalStatus } from "./signal-card.types"

const STATUS: Record<SignalStatus, { label: string; dot: string; text: string }> = {
  healthy: { label: "Healthy", dot: "bg-rx-emerald", text: "text-rx-emerald" },
  warning: { label: "Warning", dot: "bg-rx-amber", text: "text-rx-amber" },
  critical: { label: "Critical", dot: "bg-rx-rose", text: "text-rx-rose" },
  neutral: { label: "Neutral", dot: "bg-muted-foreground", text: "text-muted-foreground" },
}

function formatDelta(delta: number) {
  const sign = delta > 0 ? "+" : delta < 0 ? "-" : ""
  return `${sign}${Math.abs(delta)}`
}

function SignalCard({
  label,
  value,
  unit,
  delta,
  deltaSuffix = "%",
  invertDelta = false,
  status = "neutral",
  data,
  time,
  variant,
  density,
  className,
  children,
  ...props
}: SignalCardProps & SignalCardVariantProps) {
  const statusMeta = STATUS[status]
  const direction = delta === undefined ? "flat" : delta > 0 ? "up" : delta < 0 ? "down" : "flat"
  const DeltaIcon = direction === "up" ? TrendUp : direction === "down" ? TrendDown : Minus
  const isGood =
    delta === undefined || delta === 0
      ? null
      : invertDelta
        ? delta < 0
        : delta > 0

  return (
    <article
      data-slot="signal-card"
      data-status={status}
      data-direction={direction}
      className={cn(signalCardVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <h3 className="truncate text-sm font-normal text-muted-foreground">{label}</h3>
        <Badge
          variant="outline"
          className="shrink-0 border-border/35 font-dotmatrix text-[0.62rem] tracking-wide uppercase"
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              statusMeta.dot,
            )}
          />
          <span
            className={cn(
              "transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              statusMeta.text,
            )}
          >
            {statusMeta.label}
          </span>
        </Badge>
      </div>

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p
          key={String(value)}
          className="font-dotmatrix text-xl leading-none font-normal text-foreground tabular-nums animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {value}
          {unit ? (
            <span className="ml-1 text-xs text-muted-foreground">{unit}</span>
          ) : null}
        </p>
        {delta !== undefined ? (
          <p
            key={`${delta}-${status}`}
            className={cn(
              "inline-flex items-center gap-1 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none",
              isGood === null
                ? "text-muted-foreground"
                : isGood
                  ? "text-rx-emerald"
                  : "text-rx-rose",
            )}
          >
            <DeltaIcon size={12} weight="light" aria-hidden />
            {formatDelta(delta)}
            {deltaSuffix}
          </p>
        ) : null}
        {time ? (
          <p className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {time}
          </p>
        ) : null}
      </div>

      {data && data.length > 1 ? (
        <Sparkline data={data} label={`${label} trend`} className="h-10 w-full" />
      ) : null}

      {children}
    </article>
  )
}

export { SignalCard }
