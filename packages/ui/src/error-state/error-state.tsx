import { Button } from "../button/button"
import { OctagonXIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function ErrorState({
  className,
  title = "Something went wrong",
  description,
  onRetry,
  retryLabel = "Try again",
}: {
  className?: string
  title?: string
  description?: string
  onRetry?: () => void
  retryLabel?: string
}) {
  return (
    <div
      data-slot="error-state"
      data-status="error"
      role="alert"
      className={cn(
        "s02-dialog-in flex flex-col items-center justify-center gap-3 rounded-2xl bg-card px-6 py-10 text-center shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-full bg-rx-rose/12 text-rx-rose transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&_svg]:size-5">
        <OctagonXIcon />
      </span>
      <p className="text-base font-normal text-foreground">{title}</p>
      {description ? (
        <p className="max-w-sm text-sm font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
      {onRetry ? (
        <Button
          size="sm"
          variant="secondary"
          onClick={onRetry}
          className="mt-1 min-h-11 transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none"
        >
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}

export { ErrorState }
