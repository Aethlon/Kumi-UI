import * as React from "react"

import { cn } from "@kumi/utils"

const COLS = 28
const ROWS = 2
const CELLS = COLS * ROWS

/* 4x4 Bayer ordered-dither thresholds (0-15), indexed [row % 4][col % 4]. */
const BAYER_4X4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
]

function formatMoney(value: number) {
  return `$${value.toFixed(2)}`
}

function formatTokens(value: number) {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(value)
}

function CostTracker({
  totalCost,
  tokens,
  runs,
  budget,
  className,
}: {
  totalCost: number
  tokens: number
  runs: number
  budget?: number
  className?: string
}) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const actualPercent =
    budget && budget > 0 ? (totalCost / budget) * 100 : 0
  const fill = Math.min(1, Math.max(0, actualPercent / 100))
  const over = budget !== undefined && totalCost > budget

  /* Bayer falloff across the 4-column edge zone dissolves the fill edge
     into a dither instead of a hard line. */
  function cellOpacity(col: number, row: number) {
    if (fill >= 1) return 1
    if (fill <= 0) return 0
    const edge = fill * COLS
    const center = col + 0.5
    if (center < edge - 2) return 1
    if (center >= edge + 2) return 0
    const threshold = BAYER_4X4[row * 4 + (col % 4)] / 16
    const remaining = 1 - (center - (edge - 2)) / 4
    return remaining > threshold ? 0.3 + 0.7 * remaining : 0
  }

  return (
    <div
      data-slot="cost-tracker"
      data-over={over || undefined}
      className={cn(
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Spend</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {runs} RUNS · {formatTokens(tokens)} TOKENS
        </p>
      </div>
      <p className="font-dotmatrix text-3xl text-foreground">
        {formatMoney(totalCost)}
        {budget !== undefined ? (
          <span className="text-base text-muted-foreground">
            {" "}
            / {formatMoney(budget)}
          </span>
        ) : null}
      </p>
      {budget !== undefined ? (
        <div className="grid gap-1.5">
          <div
            role="progressbar"
            aria-valuenow={Math.min(100, Math.round(actualPercent))}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Budget used"
            className="grid gap-[3px] [grid-template-columns:repeat(28,minmax(0,1fr))]"
          >
            {Array.from({ length: CELLS }, (_, index) => {
              const col = index % COLS
              const row = Math.floor(index / COLS)
              return (
                <span
                  key={index}
                  aria-hidden
                  className="h-2.5 overflow-hidden rounded-[3px] bg-muted"
                >
                  <span
                    className={cn(
                      "block h-full w-full transition-opacity duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      over ? "bg-rx-rose" : "bg-brand",
                    )}
                    style={{
                      opacity: mounted ? cellOpacity(col, row) : 0,
                      /* Chart stagger stays within the 300ms budget. */
                      transitionDelay: `${Math.min(240, col * 8 + row * 12)}ms`,
                    }}
                  />
                </span>
              )
            })}
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <p
              className={cn(
                "font-dotmatrix text-[0.65rem] tracking-widest",
                over ? "text-rx-rose" : "text-muted-foreground",
              )}
            >
              {Math.round(actualPercent)}% OF BUDGET{over ? " · OVER" : ""}
            </p>
            {!over ? (
              <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                {formatMoney(Math.max(0, budget - totalCost))} LEFT
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { CostTracker }
