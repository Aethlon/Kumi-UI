import * as React from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type DraftState = "idle" | "saving" | "saved"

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
        "inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-normal text-muted-foreground",
        className,
      )}
    >
      {state === "saving" ? (
        <>
          <Spinner className="size-3.5 shrink-0" />
          <span>Saving…</span>
        </>
      ) : state === "saved" ? (
        <>
          <CheckIcon className="size-3.5 shrink-0 text-brand" aria-hidden />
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
      {state === "idle" && onSave ? (
        <Button
          variant="ghost"
          size="xs"
          aria-label="Save draft now"
          onClick={onSave}
          className="h-5 px-1.5"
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
          className="h-5 px-1.5"
        >
          Retry
        </Button>
      ) : null}
    </span>
  )
}

function useDraftIndicator(initialState: DraftState = "idle") {
  const [state, setState] = React.useState<DraftState>(initialState)
  const [savedAt, setSavedAt] = React.useState<string | undefined>(undefined)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const save = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setState("saving")
    timerRef.current = setTimeout(() => {
      setSavedAt(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      )
      setState("saved")
    }, 900)
  }, [])

  const reset = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setState("idle")
    setSavedAt(undefined)
  }, [])

  return { state, savedAt, save, reset, setState }
}

export { DraftIndicator, useDraftIndicator }
export type { DraftState }
