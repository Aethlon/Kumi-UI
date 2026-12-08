import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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
      className={cn("inline-flex items-center gap-1", className)}
      aria-label={`Response ${index + 1} of ${count}`}
    >
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Previous response"
        disabled={index <= 0}
        onClick={() => onIndexChange(Math.max(0, index - 1))}
      >
        <ChevronLeftIcon />
      </Button>
      <span className="min-w-10 text-center font-dotmatrix text-xs text-muted-foreground">
        {index + 1} / {count}
      </span>
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Next response"
        disabled={index >= count - 1}
        onClick={() => onIndexChange(Math.min(count - 1, index + 1))}
      >
        <ChevronRightIcon />
      </Button>
    </div>
  )
}

export { ResponseSwitcher }
