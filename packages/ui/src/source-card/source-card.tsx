import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { badgeVariants } from "../badge/badge"
import { cn } from "@kumi/utils"

function hostLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

function SourceMark({ url }: { url: string }) {
  const letter = hostLabel(url).charAt(0).toUpperCase() || "#"
  return (
    <Avatar size="sm" className="size-8 rounded-lg">
      <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-xs text-foreground">
        {letter}
      </AvatarFallback>
    </Avatar>
  )
}

function SourceCard({
  title,
  url,
  snippet,
  index,
  className,
}: {
  title: string
  url: string
  snippet?: string
  /** Optional source number, rendered as a dot-matrix marker. */
  index?: number
  className?: string
}) {
  return (
    <TooltipProvider delay={400}>
      <Tooltip>
        <TooltipTrigger
          render={
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              data-slot="source-card"
              className={cn(
                "s02-reveal group/source flex w-full min-w-0 max-w-sm touch-manipulation items-start gap-3 rounded-xl bg-muted/40 p-3 outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-visible:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                className
              )}
            />
          }
        >
          <SourceMark url={url} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-normal text-foreground">
              {title}
            </span>
            <span className="block truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              {hostLabel(url)}
            </span>
            {snippet ? (
              <span className="mt-1 line-clamp-2 block text-xs font-normal text-muted-foreground">
                {snippet}
              </span>
            ) : null}
          </span>
          {typeof index === "number" ? (
            <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
              {String(index).padStart(2, "0")}
            </span>
          ) : null}
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-72">
          {url}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function InlineCitation({
  index,
  title,
  url,
  snippet,
}: {
  index: number
  title: string
  url: string
  snippet?: string
}) {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            data-slot="inline-citation"
            aria-label={`Source ${index}: ${title}`}
            className={cn(
              badgeVariants({ variant: "outline" }),
              "mx-0.5 inline-flex h-5 min-h-11 min-w-11 translate-y-[-1px] cursor-pointer touch-manipulation items-center justify-center rounded-md bg-brand/10 px-1.5 align-baseline text-brand tabular-nums transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:bg-brand/20 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-5 sm:min-w-5"
            )}
          />
        }
      >
        {index}
      </PopoverTrigger>
      <PopoverContent className="w-72 max-w-[calc(100vw-2rem)]">
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription className="font-dotmatrix text-xs">
            {hostLabel(url)}
          </PopoverDescription>
        </PopoverHeader>
        {snippet ? (
          <p className="text-sm font-normal text-muted-foreground">{snippet}</p>
        ) : null}
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 w-fit touch-manipulation items-center font-dotmatrix text-xs text-brand underline-offset-4 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:underline focus-visible:bg-brand/10 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-6"
        >
          OPEN SOURCE
        </a>
      </PopoverContent>
    </Popover>
  )
}

export { SourceCard, InlineCitation }
