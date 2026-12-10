import * as React from "react"
import { ArrowSquareOut, LinkSimple } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { citationCardVariants, type CitationCardVariantProps } from "./citation-card.variants"
import type { CitationCardProps } from "./citation-card.types"

function CitationCard({
  index,
  title,
  source,
  excerpt,
  url,
  locator,
  year,
  highlighted = false,
  className,
  variant,
  size,
  ...props
}: CitationCardProps & CitationCardVariantProps) {
  const [expanded, setExpanded] = React.useState(false)
  const meta = [source, year != null ? String(year) : null, locator].filter(Boolean).join(" · ")

  return (
    <article
      data-slot="citation-card"
      data-highlighted={highlighted || undefined}
      className={cn(
        citationCardVariants({ variant, size }),
        highlighted && "border-brand/50 bg-brand/[0.06]",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        {typeof index === "number" ? (
          <span
            aria-hidden
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-md font-dotmatrix text-xs tabular-nums transition-colors duration-150 ease-[var(--ease-snappy)]",
              highlighted ? "bg-brand text-brand-foreground" : "bg-brand/10 text-brand",
            )}
          >
            {index}
          </span>
        ) : (
          <span
            aria-hidden
            className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"
          >
            <LinkSimple size={14} weight="light" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-normal text-foreground">{title}</h3>
          <p className="mt-0.5 truncate font-dotmatrix text-[0.68rem] text-muted-foreground">{meta}</p>
        </div>
        {locator ? (
          <Badge
            variant="outline"
            className="shrink-0 border-border/35 bg-muted/50 font-dotmatrix text-[0.65rem] text-muted-foreground"
          >
            {locator}
          </Badge>
        ) : null}
      </div>

      <blockquote
        className={cn(
          "border-l-2 border-border/60 pl-3 text-sm font-normal leading-relaxed text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)]",
          highlighted && "border-brand text-foreground",
          !expanded && "line-clamp-2",
        )}
      >
        {excerpt}
      </blockquote>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="xs"
          variant="ghost"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="px-0 font-dotmatrix text-[0.7rem] text-brand"
        >
          {expanded ? "SHOW LESS" : "SHOW CONTEXT"}
        </Button>
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open citation: ${title}`}
            className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 font-dotmatrix text-[0.7rem] text-brand outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            OPEN SOURCE
            <ArrowSquareOut size={13} weight="light" aria-hidden />
          </a>
        ) : null}
      </div>
    </article>
  )
}

export { CitationCard }
