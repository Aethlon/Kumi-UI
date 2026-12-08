import { cn } from "@kumi/utils"

function RetrievalResult({
  rank,
  text,
  score,
  source,
  className,
}: {
  rank: number
  text: string
  score: number
  source?: string
  className?: string
}) {
  const clamped = Math.min(100, Math.max(0, score * 100))
  const tone = clamped >= 70 ? "bg-brand" : clamped >= 40 ? "bg-rx-amber" : "bg-rx-rose"

  return (
    <div
      data-slot="retrieval-result"
      className={cn("flex w-full max-w-md gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <span
        aria-hidden
        className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
      >
        {rank}
      </span>
      <div className="grid min-w-0 flex-1 gap-2">
        <p className="line-clamp-3 text-sm font-normal text-muted-foreground">{text}</p>
        <div className="flex items-center gap-3">
          <div
            role="meter"
            aria-valuenow={Math.round(clamped)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Relevance ${Math.round(clamped)} percent`}
            className="h-1.5 w-28 overflow-hidden rounded-full bg-muted"
          >
            <span
              className={cn("block h-full rounded-full transition-all duration-500 ease-[var(--ease-smooth)]", tone)}
              style={{ width: `${clamped}%` }}
            />
          </div>
          <span className="font-dotmatrix text-xs text-foreground">{(score).toFixed(2)}</span>
          {source ? (
            <span className="min-w-0 flex-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
              {source}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { RetrievalResult }
