import { useState } from "react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface ContextMapTile {
  label: string
  tokens: number
  pct: number
  color?: string
}

const DEFAULT_PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-violet)",
  "var(--rx-cyan)",
  "var(--rx-lime)",
]

function formatTokens(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000)
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function ContextMap({
  tiles,
  limit,
  onCompact,
  className,
}: {
  tiles: ContextMapTile[]
  limit?: number
  onCompact?: (freedTokens: number) => void
  className?: string
}) {
  const [compacted, setCompacted] = useState(false)

  const isConversation = (label: string) =>
    label.toLowerCase().includes("conversation")

  const conversationTile = tiles.find((tile) => isConversation(tile.label))
  const freedTokens = conversationTile
    ? Math.round(Math.max(0, conversationTile.tokens) * 0.6)
    : 0

  const effective = tiles.map((tile, index) => {
    const fold = compacted && isConversation(tile.label)
    return {
      ...tile,
      tokens: fold ? Math.round(Math.max(0, tile.tokens) * 0.4) : Math.max(0, tile.tokens),
      pct: fold ? Math.max(0, tile.pct) * 0.4 : Math.max(0, tile.pct),
      color: tile.color ?? DEFAULT_PALETTE[index % DEFAULT_PALETTE.length],
    }
  })

  const used = effective.reduce((sum, tile) => sum + tile.tokens, 0)
  const percent = limit && limit > 0 ? Math.round((used / limit) * 100) : 0

  const summary = `Context map: ${formatTokens(used)} tokens${limit ? ` of ${formatTokens(limit)} (${percent}%)` : ""}. ${effective
    .map((tile) => `${tile.label} ${formatTokens(tile.tokens)}`)
    .join(", ")}.`

  function compact() {
    if (compacted || !conversationTile) return
    setCompacted(true)
    onCompact?.(freedTokens)
  }

  return (
    <div
      data-slot="context-map"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-micro">Context map</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {limit
            ? `${formatTokens(used)} / ${formatTokens(limit)} · ${percent}%`
            : `${formatTokens(used)} TOKENS`}
        </p>
        {compacted && freedTokens > 0 ? (
          <p key="freed" className="s02-overlay-in font-dotmatrix text-xs text-brand tabular-nums">
            + {formatTokens(freedTokens)} FREED
          </p>
        ) : null}
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto max-sm:min-h-11"
          disabled={compacted || !conversationTile}
          onClick={compact}
          aria-label="Compact old conversation turns by 60 percent"
        >
          {compacted ? (
            <>
              <CheckIcon className="text-brand" />
              Compacted
            </>
          ) : (
            "Compact old turns"
          )}
        </Button>
      </div>

      {tiles.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          Nothing in context to map yet.
        </p>
      ) : (
        <>
          <div
            className="s02-list-in flex flex-wrap gap-1.5"
            role="img"
            aria-label={summary}
          >
            {effective.map((tile) => {
              const height = tile.pct > 18 ? 112 : tile.pct > 8 ? 84 : 64
              return (
                <div
                  key={tile.label}
                  title={`${tile.label}: ${formatTokens(tile.tokens)} tokens (${Math.round(tile.pct)}%)`}
                  className="flex min-w-28 flex-col justify-between rounded-lg p-3 transition-[flex-basis] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
                  style={{
                    flexBasis: `${Math.max(12, tile.pct)}%`,
                    height,
                    background: `color-mix(in srgb, ${tile.color} 28%, var(--card))`,
                  }}
                >
                  <span className="truncate text-xs font-normal text-foreground">
                    {tile.label}
                  </span>
                  <span className="font-dotmatrix text-sm text-foreground tabular-nums">
                    {formatTokens(tile.tokens)}
                  </span>
                </div>
              )
            })}
          </div>

          <ul className="s02-list-in flex flex-wrap gap-x-4 gap-y-1.5">
            {effective.map((tile) => (
              <li
                key={`legend-${tile.label}`}
                className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full bg-brand"
                  style={{ background: tile.color }}
                />
                {tile.label}
                <span className="font-dotmatrix tabular-nums">
                  {formatTokens(tile.tokens)} · {Math.round(tile.pct)}%
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export { ContextMap }
export type { ContextMapTile }
