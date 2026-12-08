import { Button } from "@/components/ui/button"
import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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
      aria-live="polite"
      className={cn("flex w-full flex-col gap-1.5", className)}
    >
      <div className="flex items-center gap-2 px-1">
        <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          Queued
        </span>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {items.length}
        </span>
      </div>
      <ul className="flex flex-col gap-1.5">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2"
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
                className="shrink-0 text-brand hover:bg-brand/10 hover:text-brand"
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
                className="shrink-0"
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
