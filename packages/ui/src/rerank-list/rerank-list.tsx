import { Fragment } from "react"

import { cn } from "@kumi/utils"

interface RerankListItem {
  id: string
  text: string
  similarity: number
  relevance: number
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function Meter({
  label,
  value,
  fillClassName,
}: {
  label: string
  value: number
  fillClassName: string
}) {
  const clamped = clamp01(value)
  return (
    <div className="flex items-center gap-2">
      <span className="w-8 shrink-0 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
        {label}
      </span>
      <div
        role="meter"
        aria-valuenow={Math.round(clamped * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label} ${clamped.toFixed(2)}`}
        className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
      >
        <span
          className={cn(
            "block h-full rounded-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            fillClassName,
          )}
          style={{ width: `${clamped * 100}%` }}
        />
      </div>
      <span className="w-8 shrink-0 text-right font-dotmatrix text-xs text-foreground tabular-nums">
        {clamped.toFixed(2)}
      </span>
    </div>
  )
}

function CutMarker() {
  return (
    <li
      role="separator"
      aria-label="Kept for prompt"
      className="flex items-center gap-2 py-0.5"
    >
      <span aria-hidden className="h-px flex-1 bg-border" />
      <span className="font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase">
        KEPT FOR PROMPT
      </span>
      <span aria-hidden className="h-px flex-1 bg-border" />
    </li>
  )
}

function RerankList({
  items,
  cutoff = 3,
  className,
}: {
  items: RerankListItem[]
  cutoff?: number
  className?: string
}) {
  const sorted = [...items].sort(
    (a, b) => clamp01(b.relevance) - clamp01(a.relevance),
  )
  const kept = Math.min(sorted.length, Math.max(0, Math.floor(cutoff)))
  const dropped = sorted.length - kept

  return (
    <div
      data-slot="rerank-list"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="text-micro">Reranked results</p>
        <p className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {kept} KEPT · {dropped} DROPPED
        </p>
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          No retrieval results to rerank.
        </p>
      ) : (
        <ol className="s02-list-in grid gap-3">
          {kept === 0 ? <CutMarker /> : null}
          {sorted.map((item, index) => {
            const rank = index + 1
            const isDropped = rank > kept
            return (
              <Fragment key={item.id}>
                <li
                  data-slot="rerank-list-item"
                  data-state={isDropped ? "dropped" : "kept"}
                  className={cn(
                    "flex gap-3 transition-opacity duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    isDropped && "opacity-45",
                  )}
                >
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground tabular-nums"
                  >
                    {String(rank).padStart(2, "0")}
                  </span>
                  <div className="grid min-w-0 flex-1 gap-2">
                    <div className="flex items-start gap-2">
                      <p className="line-clamp-2 min-w-0 flex-1 text-sm font-normal text-muted-foreground">
                        <span className="sr-only">Rank {rank}. </span>
                        {item.text}
                      </p>
                      {isDropped ? (
                        <span className="mt-0.5 shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                          dropped
                        </span>
                      ) : null}
                    </div>
                    <div className="grid gap-1">
                      <Meter
                        label="Sim"
                        value={item.similarity}
                        fillClassName="bg-muted-foreground/60"
                      />
                      <Meter
                        label="Rel"
                        value={item.relevance}
                        fillClassName="bg-brand"
                      />
                    </div>
                  </div>
                </li>
                {rank === kept && kept < sorted.length ? <CutMarker /> : null}
              </Fragment>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { RerankList }
export type { RerankListItem }
