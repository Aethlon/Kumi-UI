import * as React from "react"
import { LinkSimpleIcon as LinkSimple } from "@kumi/icons"

import { CitationCard } from "../citation-card/citation-card"
import { cn } from "@kumi/utils"

import { citationListVariants, type CitationListVariantProps } from "./citation-list.variants"
import type { CitationListProps } from "./citation-list.types"

function CitationList({
  title = "Sources",
  claim,
  citations,
  onCitationFocus,
  className,
  variant,
  size,
  ...props
}: CitationListProps & CitationListVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const focusedIndex = activeIndex

  function focusItem(index: number | null) {
    setActiveIndex(index)
    if (index !== null) {
      const citation = citations[index]
      if (citation) onCitationFocus?.(citation, index)
    }
  }

  return (
    <div
      data-slot="citation-list"
      className={cn(citationListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <LinkSimple size={18} weight="light" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">{title}</h3>
          <p className="font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
            {citations.length} CITATIONS
            {focusedIndex !== null ? ` · FOCUSING [${focusedIndex + 1}]` : ""}
          </p>
        </div>
      </div>

      {claim ? (
        <p
          className={cn(
            "rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal leading-relaxed text-foreground transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          )}
        >
          {claim}{" "}
          {focusedIndex !== null ? (
            <span
              key={focusedIndex}
              className="s02-overlay-in ml-1 inline-flex translate-y-[-1px] items-center rounded bg-brand px-1.5 py-0.5 align-baseline font-dotmatrix text-[0.65rem] text-brand-foreground tabular-nums"
            >
              {focusedIndex + 1}
            </span>
          ) : null}
        </p>
      ) : null}

      {citations.length > 0 ? (
        <div className="flex flex-col gap-2.5">
          {citations.map((citation, index) => (
            <div
              key={citation.id}
              data-slot="citation-list-item"
              data-active={(focusedIndex === index) || undefined}
              aria-label={`Citation ${index + 1}: ${citation.title}`}
              onMouseEnter={() => focusItem(index)}
              onMouseLeave={() => focusItem(null)}
              onFocus={() => focusItem(index)}
              onBlur={() => focusItem(null)}
              className={cn(
                "min-w-0 rounded-2xl transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                focusedIndex !== null && focusedIndex !== index && "opacity-55",
              )}
            >
              <CitationCard
                index={index + 1}
                title={citation.title}
                source={citation.source}
                excerpt={citation.excerpt}
                url={citation.url}
                locator={citation.locator}
                year={citation.year}
                highlighted={focusedIndex === index}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-4 text-center text-xs font-normal text-muted-foreground">
          No citations attached yet.
        </p>
      )}
    </div>
  )
}

export { CitationList }
