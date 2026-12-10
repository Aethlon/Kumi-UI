import { Check } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { draftStatusVariants, type DraftStatusVariantProps } from "./draft-status.variants"
import type { DraftStatusProps } from "./draft-status.types"

/*
 * DraftStatus — presentational draft lifecycle readout (idle / saving /
 * saved / error) with a dotmatrix timestamp. It owns no timers; the
 * consumer (or example) drives state changes.
 */
function DraftStatus({
  state = "idle",
  savedAt,
  idleLabel = "Draft",
  saveLabel = "Save now",
  onSave,
  onRetry,
  variant,
  size,
  className,
  ...props
}: DraftStatusProps & DraftStatusVariantProps) {
  const label =
    state === "saving"
      ? "Saving draft"
      : state === "saved"
        ? `Draft saved${savedAt ? ` at ${savedAt}` : ""}`
        : state === "error"
          ? "Draft could not be saved"
          : idleLabel

  return (
    <span
      data-slot="draft-status"
      data-state={state}
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn(draftStatusVariants({ variant, size }), className)}
      {...props}
    >
      {state === "saving" ? (
        <>
          <Spinner className="size-3.5 shrink-0 text-brand motion-reduce:animate-none" />
          <span className="text-brand">Saving…</span>
        </>
      ) : state === "saved" ? (
        <>
          <Check size={14} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          <span className="text-foreground">Saved</span>
          {savedAt ? <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{savedAt}</span> : null}
        </>
      ) : state === "error" ? (
        <>
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
          <span className="text-rx-rose">Save failed</span>
          {onRetry ? (
            <Button type="button" variant="ghost" size="xs" aria-label="Retry saving draft" onClick={onRetry} className="h-5 px-1.5">
              Retry
            </Button>
          ) : null}
        </>
      ) : (
        <>
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
          <span className="text-muted-foreground">{idleLabel}</span>
          {onSave ? (
            <Button type="button" variant="ghost" size="xs" aria-label="Save draft now" onClick={onSave} className="h-5 px-1.5">
              {saveLabel}
            </Button>
          ) : null}
        </>
      )}
    </span>
  )
}

export { DraftStatus }
