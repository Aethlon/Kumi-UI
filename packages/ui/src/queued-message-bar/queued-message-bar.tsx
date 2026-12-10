import { Button } from "../button/button"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface QueuedMessage {
  id: string
  text: string
}

function QueuedMessageBar({
  items,
  onRemove,
  onSendNow,
  className,
}: {
  items: QueuedMessage[]
  onRemove?: (id: string) => void
  onSendNow?: (id: string) => void
  className?: string
}) {
  if (items.length === 0) return null

  return (
    <div
      data-slot="queued-message-bar"
      data-count={items.length}
      className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}
    >
      <div className="flex items-center gap-2 px-1">
        <span
          aria-hidden
          className="size-1.5 shrink-0 rounded-full bg-brand transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
        <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          Queued
        </span>
        <span
          key={items.length}
          data-slot="queued-message-bar-count"
          aria-live="polite"
          className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
        >
          {items.length}
        </span>
      </div>
      <ul className="s02-list-in flex max-h-64 flex-col gap-1.5 overflow-y-auto overscroll-contain">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="flex min-w-0 items-center gap-2 rounded-lg bg-muted px-3 py-1.5 transition-[background-color] duration-150 ease-[var(--ease-snappy)] hover:bg-accent motion-reduce:transition-none sm:py-2"
          >
            <span
              aria-hidden
              className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              className="min-w-0 flex-1 truncate text-sm font-normal text-foreground"
              title={item.text}
            >
              {item.text}
            </span>
            {index === 0 && onSendNow ? (
              <Button
                variant="ghost"
                size="xs"
                aria-label={`Send now: ${item.text}`}
                onClick={() => onSendNow(item.id)}
                className="min-h-11 shrink-0 text-brand transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-brand/10 hover:text-brand active:scale-[0.98] motion-reduce:transition-none sm:min-h-6"
              >
                Send now
              </Button>
            ) : null}
            {onRemove ? (
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={`Remove queued message: ${item.text}`}
                onClick={() => onRemove(item.id)}
                className="size-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:size-6"
              >
                <XIcon />
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

export { QueuedMessageBar }
export type { QueuedMessage }
