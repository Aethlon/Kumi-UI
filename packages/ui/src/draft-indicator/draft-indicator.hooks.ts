import * as React from "react"

import type { DraftState } from "./draft-indicator.types"

/** Drives the DraftIndicator lifecycle: save() settles to saved, reset() returns to idle. */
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

export { useDraftIndicator }
