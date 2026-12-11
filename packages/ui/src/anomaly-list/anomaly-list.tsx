import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  anomalyListRowVariants,
  anomalyListVariants,
  type AnomalyListVariantProps,
} from "./anomaly-list.variants"
import type { AnomalyListProps, AnomalyListTone } from "./anomaly-list.types"

const TONE_DOT: Record<AnomalyListTone, string> = {
  info: "bg-rx-sky",
  warning: "bg-rx-amber",
  critical: "bg-rx-rose",
}

const TONE_TEXT: Record<AnomalyListTone, string> = {
  info: "text-rx-sky",
  warning: "text-rx-amber",
  critical: "text-rx-rose",
}

function formatDeviation(value: number) {
  const sign = value > 0 ? "+" : value < 0 ? "-" : ""
  return `${sign}${Math.abs(value)}%`
}

function AnomalyList({
  items,
  selectedId,
  onSelect,
  emptyLabel = "No anomalies detected.",
  ariaLabel = "Anomalies",
  variant,
  className,
  ...props
}: AnomalyListProps & AnomalyListVariantProps) {
  return (
    <ul
      data-slot="anomaly-list"
      aria-label={ariaLabel}
      className={cn(anomalyListVariants({ variant }), "s02-list-in", className)}
      {...props}
    >
      {items.length === 0 ? (
        <li>
          <p className="px-3 py-6 text-center text-sm font-normal text-muted-foreground">
            {emptyLabel}
          </p>
        </li>
      ) : (
        items.map((item) => {
          const selected = selectedId !== undefined && item.id === selectedId
          const tone = item.tone ?? "warning"
          const subline = [
            item.metric,
            item.observed !== undefined && item.expected !== undefined
              ? `${item.observed} vs ${item.expected}`
              : null,
          ]
            .filter(Boolean)
            .join(" · ")
          return (
            <li key={item.id} data-tone={tone}>
              <button
                type="button"
                aria-current={selected || undefined}
                aria-pressed={onSelect ? selected : undefined}
                onClick={() => onSelect?.(item)}
                className={cn(anomalyListRowVariants({ selected }))}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    TONE_DOT[tone],
                  )}
                />
                <span className="sr-only">{tone} anomaly.</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">
                    {item.title}
                  </span>
                  {subline ? (
                    <span className="block truncate font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                      {subline}
                    </span>
                  ) : null}
                </span>
                {item.deviationPercent !== undefined ? (
                  <span
                    className={cn(
                      "shrink-0 font-dotmatrix text-xs tabular-nums",
                      TONE_TEXT[tone],
                    )}
                  >
                    {formatDeviation(item.deviationPercent)}
                  </span>
                ) : null}
                {item.time ? (
                  <span className="hidden shrink-0 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums min-[480px]:block">
                    {item.time}
                  </span>
                ) : null}
                <CaretRight
                  size={14}
                  weight="light"
                  aria-hidden
                  className="shrink-0 text-muted-foreground"
                />
              </button>
            </li>
          )
        })
      )}
    </ul>
  )
}

export { AnomalyList }
