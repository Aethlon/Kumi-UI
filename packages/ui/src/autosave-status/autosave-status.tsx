import { CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { autosaveStatusVariants, type AutosaveStatusVariantProps } from "./autosave-status.variants"
import type { AutosaveStatusProps } from "./autosave-status.types"

/*
 * AutosaveStatus — presentational autosave readout (idle / dirty / saving /
 * saved / error / offline) with the last-save dotmatrix timestamp and the
 * autosave cadence. No timers live here; the consumer drives state.
 */
function AutosaveStatus({
  state = "idle",
  savedAt,
  intervalLabel,
  onRetry,
  variant,
  size,
  className,
  ...props
}: AutosaveStatusProps & AutosaveStatusVariantProps) {
  const label =
    state === "saving"
      ? "Autosaving"
      : state === "saved"
        ? `Autosaved${savedAt ? ` at ${savedAt}` : ""}`
        : state === "dirty"
          ? "Unsaved changes, waiting to autosave"
          : state === "error"
            ? "Autosave failed"
            : state === "offline"
              ? "Offline, autosave paused"
              : "Autosave on"

  return (
    <span
      data-slot="autosave-status"
      data-state={state}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label={label}
      className={cn(autosaveStatusVariants({ variant, size }), className)}
      {...props}
    >
      {state === "saving" ? (
        <span key="saving" className="s02-pop-in inline-flex items-center gap-1.5">
          <Spinner className="size-3.5 shrink-0 text-brand motion-reduce:animate-none" />
          <span className="text-foreground">Autosaving…</span>
        </span>
      ) : state === "saved" ? (
        <span key="saved" className="s02-pop-in inline-flex items-center gap-1.5">
          <Check size={14} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          <span className="text-foreground">Autosaved</span>
          {savedAt ? <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{savedAt}</span> : null}
          {intervalLabel ? <span className="font-dotmatrix text-xs text-muted-foreground">{intervalLabel}</span> : null}
        </span>
      ) : state === "dirty" ? (
        <span key="dirty" className="s02-pop-in inline-flex items-center gap-1.5">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-amber" />
          <span className="text-muted-foreground">Unsaved changes</span>
        </span>
      ) : state === "error" || state === "offline" ? (
        <span key={state} className="s02-pop-in inline-flex items-center gap-1.5">
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", state === "error" ? "bg-rx-rose" : "bg-muted-foreground/60")} />
          <span className="text-muted-foreground">
            {state === "error" ? "Autosave failed" : "Offline"}
          </span>
          {onRetry ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-label="Retry autosave now"
              onClick={onRetry}
              className="min-h-11 px-1.5 sm:h-5 sm:min-h-5"
            >
              Retry
            </Button>
          ) : null}
        </span>
      ) : (
        <span key="idle" className="s02-pop-in inline-flex items-center gap-1.5">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
          <span className="text-muted-foreground">Autosave on</span>
          {intervalLabel ? <span className="font-dotmatrix text-xs text-muted-foreground">{intervalLabel}</span> : null}
        </span>
      )}
    </span>
  )
}

export { AutosaveStatus }
