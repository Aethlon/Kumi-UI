import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { submitActionsVariants, type SubmitActionsVariantProps } from "./submit-actions.variants"
import type { SubmitActionsProps } from "./submit-actions.types"

/*
 * SubmitActions — the composer's closing action row: optional status text,
 * an optional secondary action, and the primary submit button (with a
 * loading spinner). Layout wraps cleanly at narrow widths.
 */
function SubmitActions({
  submitLabel = "Submit",
  secondaryLabel,
  status,
  loading = false,
  disabled = false,
  onSubmit,
  onSecondary,
  variant,
  size,
  align,
  className,
  ...props
}: SubmitActionsProps & SubmitActionsVariantProps) {
  const isDisabled = disabled || loading
  const statusKey = typeof status === "string" ? status : "status-node"
  return (
    <div
      data-slot="submit-actions"
      role="group"
      aria-label="Submit actions"
      className={cn(submitActionsVariants({ variant, size, align }), className)}
      {...props}
    >
      {status ? (
        <span className="min-w-0 flex-1 text-xs font-normal text-muted-foreground" aria-live="polite">
          <span key={statusKey} className="s02-list-in block motion-reduce:animate-none">
            <span className="block truncate">{status}</span>
          </span>
        </span>
      ) : null}
      <span className="ml-auto flex shrink-0 flex-wrap items-center gap-2">
        {secondaryLabel ? (
          <Button
            type="button"
            variant="ghost"
            size={size === "sm" ? "sm" : "default"}
            disabled={isDisabled}
            aria-disabled={isDisabled || undefined}
            onClick={onSecondary}
            className="max-sm:min-h-11"
          >
            {secondaryLabel}
          </Button>
        ) : null}
        <Button
          type="button"
          size={size === "sm" ? "sm" : "default"}
          disabled={isDisabled}
          aria-disabled={isDisabled || undefined}
          aria-busy={loading || undefined}
          onClick={onSubmit}
          className="max-sm:min-h-11"
        >
          {loading ? <Spinner className="size-3.5" /> : null}
          <span className="grid overflow-hidden">
            <span
              aria-hidden={loading || undefined}
              className={cn(
                "col-start-1 row-start-1 transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                loading ? "-translate-y-1 opacity-0" : "translate-y-0 opacity-100",
              )}
            >
              {submitLabel}
            </span>
            <span
              aria-hidden={!loading || undefined}
              className={cn(
                "col-start-1 row-start-1 transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                loading ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              Submitting…
            </span>
          </span>
        </Button>
      </span>
    </div>
  )
}

export { SubmitActions }
