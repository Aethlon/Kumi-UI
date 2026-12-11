import { Button } from "../button/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function ResponseSwitcher({
  count,
  index,
  onIndexChange,
  className,
}: {
  count: number
  index: number
  onIndexChange: (index: number) => void
  className?: string
}) {
  if (count <= 1) return null

  return (
    <div
      data-slot="response-switcher"
      data-index={index}
      data-count={count}
      role="group"
      className={cn("inline-flex items-center gap-1", className)}
      aria-label={`Response ${index + 1} of ${count}`}
    >
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Previous response"
        disabled={index <= 0}
        onClick={() => onIndexChange(Math.max(0, index - 1))}
        className="min-h-11 min-w-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-7"
      >
        <ChevronLeftIcon />
      </Button>
      <span
        key={index}
        aria-live="polite"
        aria-atomic="true"
        data-slot="response-switcher-count"
        className="s02-check-pop inline-block min-w-10 text-center font-dotmatrix text-xs text-muted-foreground tabular-nums"
      >
        {index + 1} / {count}
      </span>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Next response"
        disabled={index >= count - 1}
        onClick={() => onIndexChange(Math.min(count - 1, index + 1))}
        className="min-h-11 min-w-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-7"
      >
        <ChevronRightIcon />
      </Button>
    </div>
  )
}

export { ResponseSwitcher }
