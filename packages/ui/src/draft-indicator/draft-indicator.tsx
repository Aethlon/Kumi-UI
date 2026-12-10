import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import type { DraftState } from "./draft-indicator.types"

function DraftIndicator({
  state = "idle",
  savedAt,
  onSave,
  onRetry,
  className,
}: {
  state?: DraftState
  savedAt?: string
  onSave?: () => void
  onRetry?: () => void
  className?: string
}) {
  return (
    <span
      data-slot="draft-indicator"
      data-state={state}
      role="status"
      aria-live="polite"
      aria-label={
        state === "saving"
          ? "Saving draft"
          : state === "saved"
            ? `Draft saved${savedAt ? ` at ${savedAt}` : ""}`
            : "Draft"
      }
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        className,
      )}
    >
      <span key={state} className="s02-reveal inline-flex items-center gap-1.5">
        {state === "saving" ? (
          <>
            <Spinner className="size-3.5 shrink-0" />
            <span>Saving…</span>
          </>
        ) : state === "saved" ? (
          <>
            <CheckIcon className="s02-check-pop size-3.5 shrink-0 text-rx-emerald" aria-hidden />
            <span>Saved</span>
            {savedAt ? (
              <span className="font-dotmatrix text-[0.65rem] tabular-nums">
                {savedAt}
              </span>
            ) : null}
          </>
        ) : (
          <>
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
            />
            <span>Draft</span>
          </>
        )}
      </span>
      {state === "idle" && onSave ? (
        <Button
          variant="ghost"
          size="xs"
          aria-label="Save draft now"
          onClick={onSave}
          className="min-h-11 px-1.5 sm:min-h-6"
        >
          Save now
        </Button>
      ) : null}
      {state === "saved" && onRetry ? (
        <Button
          variant="ghost"
          size="xs"
          aria-label="Retry saving draft"
          onClick={onRetry}
          className="min-h-11 px-1.5 sm:min-h-6"
        >
          Retry
        </Button>
      ) : null}
    </span>
  )
}

export { DraftIndicator }
