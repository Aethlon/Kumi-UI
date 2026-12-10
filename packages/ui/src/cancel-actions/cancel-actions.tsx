import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { cancelActionsVariants, type CancelActionsVariantProps } from "./cancel-actions.variants"
import type { CancelActionsProps } from "./cancel-actions.types"

/*
 * CancelActions — the abandon path for a composer: a quiet cancel button
 * plus an optional destructive discard. Two-step arm for discard when a
 * callback is supplied through the example pattern: the discard button
 * requires a second press within the row (see docs).
 */
function CancelActions({
  cancelLabel = "Cancel",
  discardLabel,
  status,
  disabled = false,
  onCancel,
  onDiscard,
  variant,
  size,
  align,
  className,
  ...props
}: CancelActionsProps & CancelActionsVariantProps) {
  const [armed, setArmed] = React.useState(false)

  React.useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(false), 4000)
    return () => clearTimeout(timer)
  }, [armed])

  React.useEffect(() => {
    if (disabled) setArmed(false)
  }, [disabled])

  function handleDiscard() {
    if (!armed) {
      setArmed(true)
      return
    }
    setArmed(false)
    onDiscard?.()
  }

  return (
    <div
      data-slot="cancel-actions"
      role="group"
      aria-label="Cancel actions"
      data-armed={armed || undefined}
      className={cn(cancelActionsVariants({ variant, size, align }), className)}
      {...props}
    >
      {status ? (
        <span aria-live="polite" className="min-w-0 flex-1 text-xs font-normal text-muted-foreground">
          <span
            key={typeof status === "string" ? status : "status"}
            className="s02-pop-in inline-block"
          >
            {status}
          </span>
        </span>
      ) : null}
      <span className="ml-auto flex shrink-0 flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size={size === "sm" ? "sm" : "default"}
          disabled={disabled}
          aria-disabled={disabled || undefined}
          onClick={onCancel}
          className={cn("min-h-11", size === "sm" ? "sm:min-h-7" : "sm:min-h-8")}
        >
          {cancelLabel}
        </Button>
        {discardLabel ? (
          <Button
            type="button"
            variant="destructive"
            size={size === "sm" ? "sm" : "default"}
            disabled={disabled}
            aria-disabled={disabled || undefined}
            aria-pressed={armed}
            data-armed={armed || undefined}
            onClick={handleDiscard}
            className={cn(
              "min-h-11",
              size === "sm" ? "sm:min-h-7" : "sm:min-h-8",
              armed && "ring-2 ring-destructive/50",
            )}
          >
            <span key={armed ? "armed" : "idle"} className="s02-pop-in inline-block">
              {armed ? "Confirm discard?" : discardLabel}
            </span>
          </Button>
        ) : null}
      </span>
    </div>
  )
}

export { CancelActions }
