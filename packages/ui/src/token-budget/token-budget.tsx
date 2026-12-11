import { cn } from "@kumi/utils"

interface TokenBudgetRun {
  id?: string
  tokens: number
}

type TokenBudgetRunInput = TokenBudgetRun | number

function formatTokens(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function runTokens(run: TokenBudgetRunInput) {
  return Math.max(0, typeof run === "number" ? run : run.tokens)
}

function TokenBudget({
  runs,
  limit,
  title = "Token budget",
  className,
}: {
  runs: TokenBudgetRunInput[]
  limit: number
  title?: string
  className?: string
}) {
  const tokensList = runs.map(runTokens)
  const max = tokensList.length > 0 ? Math.max(...tokensList) : 0
  const average =
    tokensList.length > 0
      ? tokensList.reduce((sum, tokens) => sum + tokens, 0) / tokensList.length
      : 0
  const overCount = tokensList.filter((tokens) => tokens > limit).length

  /* Scale to the taller of the largest run and the limit, so the limit
     line always sits inside the chart. */
  const scale = Math.max(limit, max, 1)
  const limitPct = Math.min(100, Math.max(0, (limit / scale) * 100))
  const averagePct = Math.min(100, Math.max(0, (average / scale) * 100))

  return (
    <div
      data-slot="token-budget"
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {tokensList.length} RUNS
        </p>
      </div>

      <div
        role="img"
        aria-label={`${title}: ${tokensList.length} runs, average ${formatTokens(Math.round(average))} tokens, max ${formatTokens(max)}, limit ${formatTokens(limit)}, ${overCount} over limit`}
        className="relative"
      >
        <div aria-hidden className="flex h-24 items-end gap-1">
          {runs.map((run, index) => {
            const tokens = tokensList[index]
            const over = tokens > limit
            const heightPct = scale > 0 ? (tokens / scale) * 100 : 0
            return (
              <div
                key={typeof run === "object" && run.id ? run.id : index}
                title={`${formatTokens(tokens)} tokens${over ? " · over limit" : ""}`}
                className={cn(
                  "flex-1 rounded-t-[3px] transition-[height] duration-300 ease-[var(--ease-smooth)] motion-safe:animate-[s02-fade-in_260ms_var(--ease-smooth)_both] motion-reduce:transition-none motion-reduce:animate-none",
                  over
                    ? "bg-rx-rose shadow-[0_0_0_1px_color-mix(in_srgb,var(--rx-rose)_40%,transparent)]"
                    : "bg-foreground/35",
                )}
                style={{
                  height: `${tokens > 0 ? Math.max(3, heightPct) : 0}%`,
                  backgroundImage: over
                    ? "repeating-linear-gradient(-45deg, transparent, transparent 3px, color-mix(in srgb, var(--background) 32%, transparent) 3px, color-mix(in srgb, var(--background) 32%, transparent) 5px)"
                    : undefined,
                  transitionDelay: `${Math.min(index * 15, 180)}ms`,
                  animationDelay: `${Math.min(index * 15, 180)}ms`,
                }}
              />
            )
          })}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-0.5 rounded-full bg-foreground/40 transition-[bottom] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ bottom: `calc(${averagePct}% - 1px)` }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-foreground/70 transition-[bottom] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ bottom: `${limitPct}%` }}
        />
      </div>

      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-dotmatrix text-xs text-muted-foreground">
        <span>
          AVG{" "}
          <span
            key={Math.round(average)}
            className="text-foreground motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
          >
            {formatTokens(Math.round(average))}
          </span>
        </span>
        <span>
          MAX{" "}
          <span
            key={max}
            className="text-foreground motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
          >
            {formatTokens(max)}
          </span>
        </span>
        <span>
          LIMIT <span className="text-foreground">{formatTokens(limit)}</span>
        </span>
        {overCount > 0 ? (
          <span
            key={overCount}
            className="rounded bg-foreground px-1.5 py-0.5 text-[0.62rem] text-background motion-safe:animate-[s02-pop-in_200ms_var(--ease-snappy)] motion-reduce:animate-none"
          >
            {overCount} OVER
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { TokenBudget }
export type { TokenBudgetRun, TokenBudgetRunInput }
