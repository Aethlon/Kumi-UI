import * as React from "react"
import { BookmarkSimple, CaretDown, CaretUp } from "@phosphor-icons/react"

import { CheckIcon, CopyIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { snippetCardVariants, type SnippetCardVariantProps } from "./snippet-card.variants"
import type { SnippetCardProps } from "./snippet-card.types"

const PREVIEW_LINES = 5

function SnippetCard({
  title,
  description,
  code,
  language,
  tags = [],
  onInsert,
  insertLabel = "Insert",
  onCopy,
  favorite,
  defaultFavorite = false,
  onFavoriteChange,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  variant,
  density,
  className,
  ...props
}: SnippetCardProps & SnippetCardVariantProps) {
  const [internalFavorite, setInternalFavorite] = React.useState(defaultFavorite)
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  const isFavorite = favorite !== undefined ? favorite : internalFavorite
  const isExpanded = expanded !== undefined ? expanded : internalExpanded

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const lines = code.replace(/\n$/, "").split("\n")
  const long = lines.length > PREVIEW_LINES

  async function copy() {
    try {
      await navigator.clipboard?.writeText(code)
    } catch {
      /* clipboard unavailable — the callback still fires */
    }
    onCopy?.(code)
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  function toggleFavorite() {
    const next = !isFavorite
    if (favorite === undefined) setInternalFavorite(next)
    onFavoriteChange?.(next)
  }

  function toggleExpanded() {
    const next = !isExpanded
    if (expanded === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  return (
    <article data-slot="snippet-card" className={cn(snippetCardVariants({ variant, density }), className)} {...props}>
      <div className="flex items-start gap-2.5 px-4 pt-3.5">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            {language ? (
              <Badge variant="outline" className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest uppercase">
                {language}
              </Badge>
            ) : null}
          </div>
          {description ? <p className="mt-0.5 line-clamp-2 text-sm font-normal text-muted-foreground">{description}</p> : null}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${title} bookmark` : `Bookmark ${title}`}
          onClick={toggleFavorite}
          className="shrink-0"
        >
          <BookmarkSimple size={15} weight={isFavorite ? "fill" : "light"} aria-hidden className={isFavorite ? "text-brand" : undefined} />
        </Button>
      </div>

      <div className="px-4 pt-3">
        <div className="overflow-hidden rounded-lg border border-border/35 bg-muted/40">
          <pre
            aria-label={`Snippet ${title}`}
            className={cn(
              "overflow-x-auto px-3 py-2.5 font-dotmatrix text-xs leading-relaxed",
              long && !isExpanded && "max-h-32 overflow-y-hidden",
            )}
          >
            {lines.map((line, index) => (
              <div key={index} className="flex gap-3 whitespace-pre">
                <span aria-hidden className="w-6 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                  {index + 1}
                </span>
                <code className="text-foreground">{line || " "}</code>
              </div>
            ))}
          </pre>
          {long ? (
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={toggleExpanded}
              className="flex w-full cursor-pointer items-center justify-center gap-1 border-t border-border/35 py-1.5 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
            >
              {isExpanded ? (
                <>
                  Show less <CaretUp size={12} weight="light" aria-hidden />
                </>
              ) : (
                <>
                  Show {lines.length - PREVIEW_LINES} more lines <CaretDown size={12} weight="light" aria-hidden />
                </>
              )}
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 px-4 py-3.5">
        <Button type="button" variant="ghost" size="sm" aria-label={copied ? "Copied" : "Copy snippet"} onClick={copy}>
          {copied ? <CheckIcon size={14} className="text-rx-emerald" /> : <CopyIcon size={14} />}
          {copied ? "Copied" : "Copy"}
        </Button>
        {onInsert ? (
          <Button type="button" variant="secondary" size="sm" onClick={() => onInsert(code)}>
            {insertLabel}
          </Button>
        ) : null}
        <span className="ml-auto flex flex-wrap items-center gap-1">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-dotmatrix text-[0.65rem]">
              {tag}
            </Badge>
          ))}
        </span>
      </div>
    </article>
  )
}

export { SnippetCard }
