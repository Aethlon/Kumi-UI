import * as React from "react"
import { QuotesIcon as Quotes } from "@kumi/icons"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { quoteCardVariants, type QuoteCardVariantProps } from "./quote-card.variants"
import type { QuoteCardProps } from "./quote-card.types"

function initialsFor(attribution: QuoteCardProps["attribution"]) {
  if (attribution.initials) return attribution.initials.slice(0, 2).toUpperCase()
  return attribution.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function QuoteCard({
  quote,
  attribution,
  source,
  context,
  className,
  variant,
  size,
  ...props
}: QuoteCardProps & QuoteCardVariantProps) {
  const [expanded, setExpanded] = React.useState(false)
  const quoteId = React.useId()
  const isLong = quote.length > 180

  return (
    <figure
      data-slot="quote-card"
      className={cn(quoteCardVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className="flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
        <Quotes size={18} weight="light" />
      </span>

      <blockquote
        id={quoteId}
        className={cn(
          "text-base font-normal leading-relaxed text-foreground",
          isLong && !expanded && "line-clamp-4",
        )}
      >
        {quote}
      </blockquote>

      {isLong ? (
        <Button
          type="button"
          size="xs"
          variant="ghost"
          aria-expanded={expanded}
          aria-controls={quoteId}
          onClick={() => setExpanded((prev) => !prev)}
          className="-mt-2 min-h-11 w-fit px-0 font-dotmatrix text-[0.7rem] text-brand active:scale-[0.98] sm:min-h-0"
        >
          {expanded ? "SHOW LESS" : "READ FULL QUOTE"}
        </Button>
      ) : null}

      {context && expanded ? (
        <p className="s02-pop-in text-xs font-normal leading-relaxed text-muted-foreground">{context}</p>
      ) : null}

      <figcaption className="flex min-w-0 items-center gap-3 border-t border-border/25 pt-4">
        <Avatar size="default" className="size-10 shrink-0 rounded-full">
          {attribution.avatarSrc ? (
            <AvatarImage src={attribution.avatarSrc} alt="" className="rounded-full" />
          ) : null}
          <AvatarFallback className="rounded-full bg-muted font-dotmatrix text-xs text-foreground">
            {initialsFor(attribution)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{attribution.name}</p>
          {attribution.role ? (
            <p className="truncate text-xs font-normal text-muted-foreground">{attribution.role}</p>
          ) : null}
        </div>
        {source ? (
          <cite className="shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground not-italic">{source}</cite>
        ) : null}
      </figcaption>
    </figure>
  )
}

export { QuoteCard }
