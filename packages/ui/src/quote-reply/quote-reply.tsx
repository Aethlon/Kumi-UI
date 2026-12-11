import * as React from "react"

import { useLongPress } from "@kumi/hooks"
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
  const [revealed, setRevealed] = React.useState(false)
  const removeRef = React.useRef<HTMLButtonElement>(null)

  // Long-press shortcut: holding the quote reveals and focuses the Remove
  // button — it never removes directly. The visible Remove button (Tab +
  // Enter) and Shift+F10 on the focused quote are the equivalent paths;
  // Escape cancels a hold and clears the reveal.
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: () => {
      setRevealed(true)
      removeRef.current?.focus({ preventScroll: true })
    },
    disabled: !onRemove,
  })

  return (
    <blockquote
      data-slot="quote-reply"
      data-pressing={onRemove && pressing ? true : undefined}
      data-revealed={revealed || undefined}
      onPointerDown={handlers.onPointerDown}
      onPointerMove={handlers.onPointerMove}
      onPointerUp={handlers.onPointerUp}
      onPointerCancel={handlers.onPointerCancel}
      onPointerLeave={handlers.onPointerLeave}
      onClickCapture={handlers.onClickCapture}
      onKeyDown={(event) => {
        handlers.onKeyDown(event)
        if (event.key === "Escape") setRevealed(false)
      }}
      className={cn(
        "s02-reveal relative flex min-w-0 items-start gap-2 overflow-hidden rounded-r-lg bg-muted/50 py-2 pr-1.5 pl-3 shadow-[inset_2px_0_0_0_var(--border)] transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-within:bg-muted/70 motion-reduce:transition-none",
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
          ref={removeRef}
          variant="ghost"
          size="icon-sm"
          aria-label="Remove quoted message"
          onClick={() => {
            setRevealed(false)
            onRemove()
          }}
          className={cn(
            "size-11 shrink-0 text-muted-foreground transition-[transform,background-color,color,box-shadow] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] sm:size-7",
            revealed && "bg-accent text-foreground ring-2 ring-brand/60 hover:text-foreground"
          )}
        >
          <XIcon size={14} aria-hidden />
        </Button>
      ) : null}
      {onRemove ? (
        <span
          aria-hidden
          data-slot="quote-reply-hold-progress"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand/70"
          style={{
            transform: `scaleX(${pressing ? 1 : 0})`,
            transition: pressing
              ? `transform ${threshold}ms linear`
              : "transform 120ms var(--ease-snappy)",
          }}
        />
      ) : null}
      {revealed ? (
        <span role="status" className="sr-only">
          Remove highlighted. Activate the Remove quoted message button to remove the quote.
        </span>
      ) : null}
    </blockquote>
  )
}

export { QuoteReply }
