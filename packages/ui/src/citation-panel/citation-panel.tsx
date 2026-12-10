import * as React from "react"
import { ArrowSquareOut, Quotes } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  citationPanelVariants,
  type CitationPanelVariantProps,
} from "./citation-panel.variants"
import type { CitationPanelProps } from "./citation-panel.types"

function hostLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

/*
 * CitationPanel — claim↔source mapping for a grounded answer. Each row
 * expands to the cited snippet with an open-source link and a jump action;
 * the index tile mirrors the “[n]” markers used inline in the answer.
 */
function CitationPanel({
  citations,
  title = "Citations",
  defaultSelectedId,
  selectedId,
  onSelect,
  onJump,
  className,
  variant,
  size = "md",
  ...props
}: CitationPanelProps & CitationPanelVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? citations[0]?.id ?? null,
  )
  const activeId = selectedId ?? internalId

  function toggle(citation: (typeof citations)[number]) {
    const next = activeId === citation.id ? null : citation.id
    if (selectedId === undefined) setInternalId(next)
    onSelect?.(citation)
  }

  return (
    <div
      data-slot="citation-panel"
      className={cn(citationPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Quotes size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {citations.length} CITATIONS
        </p>
      </div>

      {citations.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No citations on this answer.
        </p>
      ) : (
        <ol className="mt-3 grid gap-1" aria-label="Citations">
          {citations.map((citation) => {
            const expanded = activeId === citation.id
            return (
              <li
                key={citation.id}
                className={cn(
                  "min-w-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                  expanded ? "bg-muted/70" : "hover:bg-muted/50",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Citation ${citation.index}: ${citation.title}`}
                  onClick={() => toggle(citation)}
                  className="flex w-full min-w-0 items-start gap-2.5 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 font-dotmatrix text-xs text-brand tabular-nums"
                  >
                    {citation.index}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {citation.title}
                    </span>
                    <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {hostLabel(citation.url)}
                      {citation.accessed ? ` · ACCESSED ${citation.accessed}` : ""}
                    </span>
                    {citation.claim && !expanded ? (
                      <span className="mt-0.5 line-clamp-1 block text-xs font-normal text-muted-foreground">
                        {citation.claim}
                      </span>
                    ) : null}
                  </span>
                  <ArrowSquareOut
                    size={14}
                    weight="light"
                    className="mt-1 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                </button>
                {expanded ? (
                  <div className="s02-reveal grid gap-2 px-2.5 pb-2.5 pl-[3.25rem]">
                    {citation.claim ? (
                      <p className="text-sm font-normal wrap-break-word text-foreground">
                        {citation.claim}
                      </p>
                    ) : null}
                    {citation.snippet ? (
                      <p className="text-xs font-normal wrap-break-word text-muted-foreground">
                        {citation.snippet}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap gap-1.5">
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => onJump?.(citation)}
                      >
                        Jump to claim
                      </Button>
                      <Button variant="ghost" size="xs" render={<a href={citation.url} target="_blank" rel="noreferrer" />}>
                        Open source
                      </Button>
                    </div>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { CitationPanel }
