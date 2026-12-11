import { resolveIcon, useIconPack, type SemanticIconName } from "@kumi/icons"
import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

import { statBandVariants, type StatBandVariantProps } from "./stat-band.variants"
import type {
  StatBandColumns,
  StatBandEntry,
  StatBandItemProps,
  StatBandProps,
  StatBandTrend,
} from "./stat-band.types"

const COLUMN_CLASSES: Record<StatBandColumns, string> = {
  "2": "grid-cols-2",
  "3": "grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-2 lg:grid-cols-4",
}

const TREND_ICON_NAME: Record<StatBandTrend, SemanticIconName> = {
  up: "arrow-up-right",
  down: "arrow-down-right",
  flat: "minus",
}

const TREND_CLASS: Record<StatBandTrend, string> = {
  up: "text-rx-emerald",
  down: "text-rx-rose",
  flat: "text-muted-foreground",
}

function StatBandCellContent({ label, value, suffix, delta, trend = "flat", hint }: StatBandEntry) {
  const pack = useIconPack()
  const TrendIcon = resolveIcon(TREND_ICON_NAME[trend], pack)
  return (
    <>
      <dt className="font-dotmatrix text-xs text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-1 flex min-w-0 flex-wrap items-baseline gap-x-1.5">
        <span className="truncate text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          {value}
        </span>
        {suffix ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">{suffix}</span>
        ) : null}
      </dd>
      {delta ? (
        <span className="mt-1.5 flex items-center gap-1.5">
          <Badge
            variant="outline"
            className={cn(
              "font-dotmatrix tabular-nums transition-[color,background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              TREND_CLASS[trend],
            )}
          >
            <TrendIcon
              key={trend}
              className="s02-check-pop"
              size={12}
              aria-hidden
            />
            {delta}
            <span className="sr-only">trend {trend}</span>
          </Badge>
          {hint ? <span className="text-xs font-normal text-muted-foreground">{hint}</span> : null}
        </span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs font-normal text-muted-foreground">{hint}</span>
      ) : null}
    </>
  )
}

function StatBand({
  eyebrow,
  title,
  meta,
  stats,
  columns = "3",
  selectedId = null,
  onSelect,
  variant,
  className,
  children,
  ...props
}: StatBandProps & StatBandVariantProps) {
  const interactive = Boolean(onSelect)
  const cells = variant === "cells"
  const showHeader = Boolean(eyebrow || title || meta)

  return (
    <section data-slot="stat-band" className={cn(statBandVariants({ variant }), className)} {...props}>
      <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-4">
        {showHeader ? (
          <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2">
            <span className="flex min-w-0 flex-col gap-1">
              {eyebrow ? (
                <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
                  {eyebrow}
                </span>
              ) : null}
              {title ? (
                <span className="text-base font-semibold tracking-tight text-foreground">
                  {title}
                </span>
              ) : null}
            </span>
            {meta ? (
              <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span>
            ) : null}
          </div>
        ) : null}
        {children ?? (
          <dl className={cn("s02-list-in grid w-full min-w-0 gap-3 sm:gap-4", COLUMN_CLASSES[columns])}>
            {stats?.map((entry, index) => {
              const id = entry.id ?? entry.label
              const active = interactive && selectedId === id
              const cellClass = cn(
                "min-w-0",
                cells &&
                  "rounded-lg border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)]",
                interactive &&
                  "rounded-lg text-left transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] motion-reduce:transition-none pointer-coarse:min-h-11",
                active && "ring-1 ring-brand/60",
              )
              return interactive ? (
                <button
                  key={`${id}-${index}`}
                  type="button"
                  data-slot="stat-band-item"
                  data-active={active || undefined}
                  aria-pressed={active}
                  aria-label={`${entry.label}: ${String(entry.value)}`}
                  onClick={() => onSelect?.(id)}
                  className={cellClass}
                >
                  <span className="flex flex-col">
                    <StatBandCellContent {...entry} />
                  </span>
                </button>
              ) : (
                <div
                  key={`${id}-${index}`}
                  data-slot="stat-band-item"
                  className={cellClass}
                >
                  <StatBandCellContent {...entry} />
                </div>
              )
            })}
          </dl>
        )}
      </div>
    </section>
  )
}

function StatBandItem({
  label,
  value,
  suffix,
  delta,
  trend,
  hint,
  active = false,
  className,
  children,
  ...props
}: StatBandItemProps) {
  return (
    <div
      data-slot="stat-band-item"
      data-active={active || undefined}
      className={cn("min-w-0", active && "rounded-lg ring-1 ring-brand/60", className)}
      {...props}
    >
      <dl>
        <StatBandCellContent
          label={label}
          value={value}
          suffix={suffix}
          delta={delta}
          trend={trend}
          hint={hint}
        />
      </dl>
      {children}
    </div>
  )
}

export { StatBand, StatBandItem }
