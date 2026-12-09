import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"

function QuoteReply({
  author,
  text,
  onRemove,
  className,
}: {
  author: string
  text: string
  onRemove?: () => void
  className?: string
}) {
  return (
    <blockquote
      data-slot="quote-reply"
      className={cn(
        "s02-reveal flex min-w-0 items-start gap-2 rounded-r-lg bg-muted/50 py-2 pr-1.5 pl-3 shadow-[inset_2px_0_0_0_var(--border)] transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-micro">{author}</p>
        <p className="mt-1 line-clamp-2 text-sm font-normal wrap-break-word text-muted-foreground">
          {text}
        </p>
      </div>
      {onRemove ? (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Remove quoted message"
          onClick={onRemove}
          className="size-9 shrink-0 text-muted-foreground sm:size-7"
        >
          <XIcon size={14} aria-hidden />
        </Button>
      ) : null}
    </blockquote>
  )
}

export { QuoteReply }
