import { MinusIcon as Minus, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

import {
  signalListRowVariants,
  signalListVariants,
  type SignalListVariantProps,
} from "./signal-list.variants"
import type { SignalListItem, SignalListProps, SignalListStatus } from "./signal-list.types"

const STATUS_DOT: Record<SignalListStatus, string> = {
  healthy: "bg-rx-emerald",
  warning: "bg-rx-amber",
  critical: "bg-rx-rose",
  neutral: "bg-muted-foreground",
}

function formatDelta(delta: number) {
  const sign = delta > 0 ? "+" : delta < 0 ? "-" : ""
  return `${sign}${Math.abs(delta)}%`
}

function SignalList({
  items,
  selectedId,
  onSelect,
  emptyLabel = "No signals to show.",
  ariaLabel = "Signals",
  variant,
  className,
  ...props
}: SignalListProps & SignalListVariantProps) {
  return (
    <ul
      data-slot="signal-list"
      aria-label={ariaLabel}
      className={cn(signalListVariants({ variant }), className)}
      {...props}
    >
      {items.length === 0 ? (
        <li>
          <p className="px-3 py-6 text-center text-sm font-normal text-muted-foreground">
            {emptyLabel}
          </p>
        </li>
      ) : (
        items.map((item: SignalListItem) => {
          const selected = selectedId !== undefined && item.id === selectedId
          const status = item.status ?? "neutral"
          const direction =
            item.delta === undefined ? "flat" : item.delta > 0 ? "up" : item.delta < 0 ? "down" : "flat"
          const DeltaIcon =
            direction === "up" ? TrendUp : direction === "down" ? TrendDown : Minus
          const isGood =
            item.delta === undefined || item.delta === 0
              ? null
              : item.invertDelta
                ? item.delta < 0
                : item.delta > 0
          return (
            <li key={item.id} data-status={status}>
              <button
                type="button"
                aria-current={selected || undefined}
                aria-pressed={onSelect ? selected : undefined}
                onClick={() => onSelect?.(item)}
                className={cn(signalListRowVariants({ selected }))}
              >
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", STATUS_DOT[status])}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">
                    {item.label}
                    <span className="sr-only"> — {status}</span>
                  </span>
                  <span
                    className={cn(
                      "flex items-center gap-1 font-dotmatrix text-[0.62rem] tabular-nums",
                      isGood === null
                        ? "text-muted-foreground"
                        : isGood
                          ? "text-rx-emerald"
                          : "text-rx-rose",
                    )}
                  >
                    {item.delta !== undefined ? (
                      <>
                        <DeltaIcon size={11} weight="light" aria-hidden />
                        {formatDelta(item.delta)}
                      </>
                    ) : (
                      <span className="uppercase">{status}</span>
                    )}
                  </span>
                </span>
                {item.data && item.data.length > 1 ? (
                  <span className="hidden w-20 shrink-0 min-[360px]:block">
                    <Sparkline data={item.data} label={`${item.label} trend`} className="h-7 w-full" />
                  </span>
                ) : null}
                <span className="shrink-0 text-right">
                  <span className="block font-dotmatrix text-sm font-normal text-foreground tabular-nums">
                    {item.value}
                  </span>
                  {item.unit ? (
                    <span className="block text-[0.65rem] font-normal text-muted-foreground">
                      {item.unit}
                    </span>
                  ) : null}
                </span>
              </button>
            </li>
          )
        })
      )}
    </ul>
  )
}

export { SignalList }
