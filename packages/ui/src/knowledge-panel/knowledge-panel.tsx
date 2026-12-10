import * as React from "react"
import { Books } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { SourceCard } from "../source-card/source-card"
import {
  knowledgePanelVariants,
  type KnowledgePanelVariantProps,
} from "./knowledge-panel.variants"
import type { KnowledgePanelProps } from "./knowledge-panel.types"

type Tab = "sources" | "facts"

/*
 * KnowledgePanel — what the agent grounded on. Sources render through the
 * shipped SourceCard; facts carry a printed confidence and resolve back to
 * the source title they were extracted from. Tabs switch without remount.
 */
function KnowledgePanel({
  sources,
  facts,
  title = "Knowledge",
  defaultTab = "sources",
  onSourceSelect,
  onFactSelect,
  className,
  variant,
  size = "md",
  ...props
}: KnowledgePanelProps & KnowledgePanelVariantProps) {
  const [tab, setTab] = React.useState<Tab>(defaultTab)
  const [selectedFactId, setSelectedFactId] = React.useState<string | null>(null)

  const sourceTitle = (id?: string) =>
    sources.find((source) => source.id === id)?.title

  return (
    <div
      data-slot="knowledge-panel"
      className={cn(knowledgePanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Books size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {sources.length} SOURCES · {facts.length} FACTS
        </p>
      </div>

      <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Knowledge views">
        {(
          [
            { id: "sources", label: "Sources", count: sources.length },
            { id: "facts", label: "Facts", count: facts.length },
          ] as const
        ).map((entry) => {
          const active = tab === entry.id
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(entry.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {entry.label}
              <span className="font-dotmatrix text-[0.65rem] tabular-nums">{entry.count}</span>
            </button>
          )
        })}
      </div>

      {tab === "sources" ? (
        sources.length === 0 ? (
          <p className="pt-3 text-sm font-normal text-muted-foreground">
            No sources retrieved yet.
          </p>
        ) : (
          <ul className="mt-3 grid gap-2" aria-label="Sources">
            {sources.map((source, index) => (
              <li key={source.id} className="min-w-0" onClick={() => onSourceSelect?.(source)}>
                <SourceCard
                  title={source.title}
                  url={source.url}
                  snippet={source.snippet}
                  index={index + 1}
                  className="max-w-none border border-border/35"
                />
                {source.accessed ? (
                  <p className="mt-1 px-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
                    ACCESSED {source.accessed}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )
      ) : facts.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No facts extracted yet.
        </p>
      ) : (
        <ul className="mt-3 grid gap-1" aria-label="Facts">
          {facts.map((fact) => {
            const confidence =
              fact.confidence === undefined
                ? null
                : Math.min(100, Math.max(0, Math.round(fact.confidence)))
            const expanded = selectedFactId === fact.id
            const origin = sourceTitle(fact.sourceId)
            return (
              <li
                key={fact.id}
                className={cn(
                  "min-w-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                  expanded ? "bg-muted/70" : "hover:bg-muted/50",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Fact: ${fact.text}`}
                  onClick={() => {
                    setSelectedFactId(expanded ? null : fact.id)
                    onFactSelect?.(fact)
                  }}
                  className="w-full min-w-0 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="block text-sm font-normal wrap-break-word text-foreground">
                    {fact.text}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    {origin ? (
                      <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                        FROM {origin.toUpperCase()}
                      </span>
                    ) : null}
                    {confidence !== null ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          role="meter"
                          aria-label={`Confidence ${confidence}`}
                          aria-valuenow={confidence}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-1.5 w-16 overflow-hidden rounded-lg bg-muted"
                        >
                          <span
                            className={cn(
                              "block h-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                              confidence >= 70 ? "bg-brand" : "bg-rx-amber",
                            )}
                            style={{ width: `${confidence}%` }}
                          />
                        </span>
                        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                          {confidence}%
                        </span>
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { KnowledgePanel }
