import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

function hostLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

function SourceMark({ url }: { url: string }) {
  const letter = hostLabel(url).charAt(0).toUpperCase() || "•"
  return (
    <span
      aria-hidden
      className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
    >
      {letter}
    </span>
  )
}

function SourceCard({
  title,
  url,
  snippet,
  className,
}: {
  title: string
  url: string
  snippet?: string
  className?: string
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      data-slot="source-card"
      className={cn(
        "flex w-full max-w-sm items-start gap-3 rounded-xl bg-muted/40 p-3 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <SourceMark url={url} />
      <span className="min-w-0">
        <span className="block truncate text-sm font-normal text-foreground">
          {title}
        </span>
        <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          {hostLabel(url)}
        </span>
        {snippet ? (
          <span className="mt-1 line-clamp-2 block text-xs font-normal text-muted-foreground">
            {snippet}
          </span>
        ) : null}
      </span>
    </a>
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
            className="mx-0.5 inline-flex translate-y-[-1px] items-center rounded-md bg-brand/10 px-1.5 py-0.5 align-baseline font-dotmatrix text-[0.65rem] text-brand outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-brand/20 focus-visible:ring-2 focus-visible:ring-ring/60"
          />
        }
      >
        {index}
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription>{hostLabel(url)}</PopoverDescription>
        </PopoverHeader>
        {snippet ? (
          <p className="text-sm font-normal text-muted-foreground">{snippet}</p>
        ) : null}
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="font-dotmatrix text-xs text-brand underline-offset-4 hover:underline"
        >
          OPEN SOURCE
        </a>
      </PopoverContent>
    </Popover>
  )
}

export { SourceCard, InlineCitation }
