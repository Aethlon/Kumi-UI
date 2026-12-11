import * as React from "react"
import { ArrowSquareOutIcon as ArrowSquareOut, QuotesIcon as Quotes } from "@kumi/icons"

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
  const baseId = React.useId()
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
        <ol className="mt-3 grid gap-1 overscroll-contain" aria-label="Citations">
          {citations.map((citation, index) => {
            const expanded = activeId === citation.id
            const bodyId = `${baseId}-${citation.id}`
            return (
              <li
                key={citation.id}
                data-state={expanded ? "open" : "closed"}
                style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                className={cn(
                  "s02-reveal min-w-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                  expanded ? "bg-muted/70" : "hover:bg-muted/50",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={bodyId}
                  aria-label={`Citation ${citation.index}: ${citation.title}`}
                  onClick={() => toggle(citation)}
                  className="flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-xs tabular-nums transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)]",
                      expanded
                        ? "scale-105 bg-brand text-primary-foreground"
                        : "bg-brand/10 text-brand",
                    )}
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
                      <span className="s02-reveal mt-0.5 line-clamp-1 block text-xs font-normal text-muted-foreground">
                        {citation.claim}
                      </span>
                    ) : null}
                  </span>
                  <ArrowSquareOut
                    size={14}
                    weight="light"
                    className={cn(
                      "mt-1 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]",
                      expanded && "-translate-y-0.5 translate-x-0.5",
                    )}
                    aria-hidden
                  />
                </button>
                <div
                  id={bodyId}
                  data-slot="citation-body"
                  data-state={expanded ? "open" : "closed"}
                  aria-hidden={!expanded}
                  inert={!expanded}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    expanded
                      ? "[grid-template-rows:1fr] opacity-100"
                      : "[grid-template-rows:0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-2 px-2.5 pb-2.5 pl-[3.25rem]">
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
                          className="min-h-11 sm:min-h-6"
                        >
                          Jump to claim
                        </Button>
                        <Button
                          variant="ghost"
                          size="xs"
                          className="min-h-11 sm:min-h-6"
                          render={<a href={citation.url} target="_blank" rel="noreferrer" />}
                        >
                          Open source
                        </Button>
                      </div>
                    </div>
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

export { CitationPanel }
