import * as React from "react"
import { SearchIcon as MagnifyingGlass } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  retrievalTraceVariants,
  type RetrievalTraceVariantProps,
} from "./retrieval-trace.variants"
import type {
  RetrievalTraceChunk,
  RetrievalTraceProps,
  RetrievalTraceStage,
} from "./retrieval-trace.types"

const STAGE_LABEL: Record<RetrievalTraceStage, string> = {
  embedded: "EMBEDDED",
  reranked: "RERANKED",
  kept: "KEPT",
  dropped: "DROPPED",
}

const STAGE_TONE: Record<RetrievalTraceStage, string> = {
  embedded: "bg-muted text-muted-foreground",
  reranked: "bg-rx-sky/15 text-rx-sky",
  kept: "bg-rx-emerald/15 text-rx-emerald",
  dropped: "bg-rx-rose/15 text-rx-rose",
}

function scoreTone(score: number) {
  if (score >= 0.7) return "bg-brand"
  if (score >= 0.4) return "bg-rx-amber"
  return "bg-rx-rose"
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

/* Stagger the first rows in on mount; capped so the whole cascade is <= 300ms. */
function revealDelay(index: number) {
  return { animationDelay: `${Math.min(index, 9) * 30}ms` }
}

/*
 * RetrievalTrace — the query→chunks path made inspectable. A header prints
 * the query and the stage funnel (embedded → reranked → kept); each chunk
 * row is a button with rank, relevance bar + printed score, and stage.
 * Expanding a row reveals the vector/keyword split behind the score.
 */
function RetrievalTrace({
  query,
  chunks,
  title = "Retrieval trace",
  totalMs,
  stageSummary,
  defaultSelectedId,
  selectedId,
  onChunkSelect,
  className,
  variant,
  size = "md",
  ...props
}: RetrievalTraceProps & RetrievalTraceVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? null,
  )
  const [keptOnly, setKeptOnly] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const detailId = React.useId()
  const activeId = selectedId ?? internalId

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const visible = keptOnly
    ? chunks.filter((chunk) => (chunk.stage ?? "kept") !== "dropped")
    : chunks

  const funnel =
    stageSummary ??
    [
      chunks.length > 0 ? `CHUNKS ${chunks.length}` : null,
      chunks.some((chunk) => chunk.stage === "kept")
        ? `KEPT ${chunks.filter((chunk) => chunk.stage === "kept").length}`
        : null,
      totalMs !== undefined ? `${totalMs}MS` : null,
    ]
      .filter(Boolean)
      .join(" → ")

  function toggle(chunk: RetrievalTraceChunk) {
    const next = activeId === chunk.id ? null : chunk.id
    if (selectedId === undefined) setInternalId(next)
    onChunkSelect?.(chunk)
  }

  return (
    <div
      data-slot="retrieval-trace"
      className={cn(retrievalTraceVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <MagnifyingGlass size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <button
          type="button"
          aria-pressed={keptOnly}
          onClick={() => setKeptOnly((value) => !value)}
          className={cn(
            "min-h-11 rounded-lg px-3 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-7 sm:px-2 motion-reduce:transition-none",
            keptOnly
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground",
          )}
        >
          Hide dropped
        </button>
      </div>

      <div className="mt-3 rounded-lg bg-muted/60 px-2.5 py-2">
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          Query
        </p>
        <p className="mt-0.5 text-sm font-normal wrap-break-word text-foreground">
          {query}
        </p>
        {funnel ? (
          <p className="mt-1 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {funnel}
          </p>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <p className="s02-reveal pt-3 text-sm font-normal text-muted-foreground motion-reduce:animate-none">
          No chunks survived this filter.
        </p>
      ) : (
        <ol className="mt-3 grid gap-1" aria-label="Retrieved chunks">
          {visible.map((chunk, index) => {
            const score = clamp01(chunk.score)
            const pct = Math.round(score * 100)
            const stage = chunk.stage ?? "kept"
            const expanded = activeId === chunk.id
            return (
              <li
                key={chunk.id}
                data-stage={stage}
                style={revealDelay(index)}
                className={cn(
                  "s02-reveal min-w-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none",
                  expanded ? "bg-muted/70" : "hover:bg-muted/50",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={detailId}
                  aria-label={`Chunk ${index + 1}: ${chunk.text}`}
                  onClick={() => toggle(chunk)}
                  className="flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.995] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                >
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground tabular-nums"
                  >
                    {index + 1}
                  </span>
                  <span className="grid min-w-0 flex-1 gap-1.5">
                    <span
                      className={cn(
                        "text-sm font-normal text-foreground",
                        expanded ? "wrap-break-word" : "line-clamp-2",
                      )}
                    >
                      {chunk.text}
                    </span>
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span
                        role="meter"
                        aria-label={`Relevance ${pct} percent`}
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-1.5 w-24 overflow-hidden rounded-lg bg-muted"
                      >
                        <span
                          className={cn(
                            "block h-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                            scoreTone(score),
                          )}
                          style={{ width: mounted ? `${pct}%` : "0%" }}
                        />
                      </span>
                      <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                        {score.toFixed(2)}
                      </span>
                      <span
                        className={cn(
                          "rounded-lg px-1.5 py-0.5 font-dotmatrix text-[0.6rem] tracking-widest transition-colors duration-200 ease-[var(--ease-snappy)]",
                          STAGE_TONE[stage],
                        )}
                      >
                        {STAGE_LABEL[stage]}
                      </span>
                      {chunk.source ? (
                        <span className="min-w-0 flex-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                          {chunk.source}
                        </span>
                      ) : null}
                    </span>
                  </span>
                </button>
                <div
                  id={detailId}
                  data-state={expanded ? "open" : "closed"}
                  aria-hidden={!expanded}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    expanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-2.5 pb-2.5 pl-[3.25rem] font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {[
                        chunk.vectorScore !== undefined
                          ? `VECTOR ${clamp01(chunk.vectorScore).toFixed(2)}`
                          : null,
                        chunk.keywordScore !== undefined
                          ? `KEYWORD ${clamp01(chunk.keywordScore).toFixed(2)}`
                          : null,
                        `SCORE ${score.toFixed(2)}`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { RetrievalTrace }
