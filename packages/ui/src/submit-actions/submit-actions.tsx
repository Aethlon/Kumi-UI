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
  return (
    <div
      data-slot="submit-actions"
      role="group"
      aria-label="Submit actions"
      className={cn(submitActionsVariants({ variant, size, align }), className)}
      {...props}
    >
      {status ? (
        <span className="min-w-0 flex-1 text-xs font-normal text-muted-foreground">{status}</span>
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
        >
          {loading ? <Spinner className="size-3.5" /> : null}
          {loading ? "Submitting…" : submitLabel}
        </Button>
      </span>
    </div>
  )
}

export { SubmitActions }
