import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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
        "flex items-start gap-2 rounded-r-lg bg-muted/60 py-2 pr-2 pl-3 shadow-[inset_3px_0_0_0_var(--brand)]",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-micro">{author}</p>
        <p className="mt-1 line-clamp-2 text-sm font-normal text-muted-foreground italic">
          {text}
        </p>
      </div>
      {onRemove ? (
        <button
          type="button"
          aria-label="Remove quoted message"
          onClick={onRemove}
          className="shrink-0 rounded-full p-1 text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <XIcon size={14} aria-hidden />
        </button>
      ) : null}
    </blockquote>
  )
}

export { QuoteReply }
