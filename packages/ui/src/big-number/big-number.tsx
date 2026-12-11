import { TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  bigNumberValueVariants,
  bigNumberVariants,
  type BigNumberVariantProps,
} from "./big-number.variants"
import type { BigNumberProps } from "./big-number.types"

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

function BigNumber({
  className,
  variant = "default",
  size = "md",
  value,
  label,
  unit,
  decimals,
  delta,
  deltaUnit = "%",
  caption,
  tone,
  ...props
}: BigNumberProps & BigNumberVariantProps) {
  const resolvedTone =
    tone ??
    (delta === undefined || delta === 0 ? "neutral" : delta > 0 ? "positive" : "negative")
  const formattedDelta =
    delta === undefined
      ? null
      : `${delta > 0 ? "+" : ""}${delta.toLocaleString("en-US", {
          minimumFractionDigits: Number.isInteger(delta) ? 0 : 1,
          maximumFractionDigits: 2,
        })}${deltaUnit}`

  return (
    <div
      data-slot="big-number"
      data-tone={resolvedTone}
      className={cn(bigNumberVariants({ variant, size }), className)}
      {...props}
    >
      {label ? (
        <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
      ) : null}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <span
          key={String(value)}
          data-slot="big-number-value"
          className={cn(bigNumberValueVariants({ size }), "inline-block leading-none motion-safe:s02-dialog-in")}
        >
          {formatValue(value, decimals)}
        </span>
        {unit ? <span className="font-dotmatrix text-sm text-muted-foreground">{unit}</span> : null}
        {formattedDelta && resolvedTone !== "neutral" ? (
          <span
            key={`${resolvedTone}-${formattedDelta}`}
            data-slot="big-number-delta"
            data-tone={resolvedTone}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border border-border/35 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-safe:s02-dialog-in motion-reduce:transition-none",
              resolvedTone === "positive" ? "bg-rx-emerald/15 text-rx-emerald" : "bg-rx-rose/15 text-rx-rose",
            )}
          >
            {resolvedTone === "positive" ? (
              <TrendUp size={16} weight="light" aria-hidden="true" />
            ) : (
              <TrendDown size={16} weight="light" aria-hidden="true" />
            )}
            {formattedDelta}
          </span>
        ) : null}
      </div>
      {caption ? <span className="text-sm text-muted-foreground">{caption}</span> : null}
    </div>
  )
}

export { BigNumber }
