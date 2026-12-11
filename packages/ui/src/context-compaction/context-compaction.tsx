import { useState } from "react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface ContextCompactionSegment {
  label: string
  tokens: number
  color?: string
}

const DEFAULT_PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-cyan)",
  "var(--rx-lime)",
  "var(--rx-orange)",
  "var(--rx-teal)",
]

/* Fraction of the folded tokens a summary keeps. */
const SUMMARY_RATIO = 0.18

function formatTokens(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000)
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function ContextCompaction({
  segments,
  limit,
  compactableLabels,
  onCompact,
  className,
}: {
  segments: ContextCompactionSegment[]
  limit: number
  compactableLabels?: string[]
  onCompact?: (freedTokens: number) => void
  className?: string
}) {
  const [compacted, setCompacted] = useState(false)

  const isCompactable = (label: string) => {
    if (compactableLabels && compactableLabels.length > 0) {
      const wanted = compactableLabels.map((entry) => entry.toLowerCase())
      const name = label.toLowerCase()
      return wanted.some((entry) => entry === name || name.includes(entry))
    }
    return /conversation|history|turns|older/i.test(label)
  }

  const compactableIndexes = segments
    .map((segment, index) => (isCompactable(segment.label) ? index : -1))
    .filter((index) => index >= 0)
  const firstCompactable = compactableIndexes[0] ?? -1

  const foldedTokens = compactableIndexes.reduce(
    (sum, index) => sum + Math.max(0, segments[index].tokens),
    0,
  )
  const summaryTokens = Math.round(foldedTokens * SUMMARY_RATIO)
  const freedTokens = Math.max(0, foldedTokens - summaryTokens)

  const effective: ContextCompactionSegment[] = compacted
    ? segments.flatMap((segment, index) => {
        if (index === firstCompactable) {
          return [
            {
              label: "Summary",
              tokens: summaryTokens,
              color: "var(--brand)",
            },
          ]
        }
        if (isCompactable(segment.label)) return []
        return [
          {
            ...segment,
            tokens: Math.max(0, segment.tokens),
            color: segment.color ?? DEFAULT_PALETTE[index % DEFAULT_PALETTE.length],
          },
        ]
      })
    : segments.map((segment, index) => ({
        ...segment,
        tokens: Math.max(0, segment.tokens),
        color: segment.color ?? DEFAULT_PALETTE[index % DEFAULT_PALETTE.length],
      }))

  const used = effective.reduce((sum, segment) => sum + segment.tokens, 0)
  const percent = limit > 0 ? Math.round((used / limit) * 100) : 0

  const summary = `Context compaction: ${formatTokens(used)} of ${formatTokens(limit)} tokens used (${percent}%). ${effective
    .map((segment) => `${segment.label} ${formatTokens(segment.tokens)}`)
    .join(", ")}.`

  function compact() {
    if (compacted || foldedTokens === 0) return
    setCompacted(true)
    onCompact?.(freedTokens)
  }

  return (
    <div
      data-slot="context-compaction"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-micro">Context compaction</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {formatTokens(used)} / {formatTokens(limit)} · {percent}%
        </p>
        {compacted ? (
          <p key="freed" className="s02-overlay-in font-dotmatrix text-xs text-brand tabular-nums">
            + {formatTokens(freedTokens)} FREED
          </p>
        ) : null}
        <Button
          variant="secondary"
          size="sm"
          className="ml-auto max-sm:min-h-11"
          disabled={compacted || foldedTokens === 0}
          onClick={compact}
          aria-label="Compact older context into a summary"
        >
          {compacted ? (
            <>
              <CheckIcon className="text-brand" />
              Compacted
            </>
          ) : (
            "Compact"
          )}
        </Button>
      </div>

      {segments.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          Nothing in context yet.
        </p>
      ) : (
        <>
          <div
            role="img"
            aria-label={summary}
            className="s02-list-in flex h-11 w-full overflow-hidden rounded-lg bg-muted"
          >
            {segments.map((segment, index) => {
              const foldable = isCompactable(segment.label)
              const isSummarySlot = compacted && index === firstCompactable
              const tokens = isSummarySlot
                ? summaryTokens
                : compacted && foldable
                  ? 0
                  : Math.max(0, segment.tokens)
              const width =
                limit > 0 ? Math.max(0, (tokens / limit) * 100) : 0
              return (
                <div
                  key={`${segment.label}-${index}`}
                  aria-hidden
                  title={
                    isSummarySlot
                      ? `Summary: ${formatTokens(summaryTokens)} tokens`
                      : `${segment.label}: ${formatTokens(Math.max(0, segment.tokens))} tokens`
                  }
                  className="h-full min-w-0 shrink-0 transition-[width,background-color] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
                  style={{
                    transitionDelay: `${Math.min(index * 40, 240)}ms`,
                    width: `${width}%`,
                    background: isSummarySlot
                      ? "var(--brand)"
                      : (segment.color ??
                        DEFAULT_PALETTE[index % DEFAULT_PALETTE.length]),
                  }}
                />
              )
            })}
          </div>

          <ul className="s02-list-in flex flex-wrap gap-x-4 gap-y-1.5">
            {effective.map((segment, index) => (
              <li
                key={`${segment.label}-${index}`}
                className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-[2px]"
                  style={{ background: segment.color }}
                />
                {segment.label}
                <span className="font-dotmatrix tabular-nums">
                  {formatTokens(segment.tokens)}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export { ContextCompaction }
export type { ContextCompactionSegment }
