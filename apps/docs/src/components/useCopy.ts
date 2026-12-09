import { useCallback, useEffect, useRef, useState } from "react"

/*
 * One copy contract for the whole docs site.
 *
 * - Clipboard API first, hidden-textarea `execCommand` fallback second
 *   (insecure origins, older Safari, permission-denied prompts).
 * - The result is reported as a transient state ("copied" / "failed")
 *   that resets after ~1.6s, so the caller never owns a timer.
 * - `copy` resolves to a boolean: callers can select the source text
 *   when both clipboard paths are unavailable.
 */

export type CopyState = "idle" | "copied" | "failed"

export const COPY_FEEDBACK_MS = 1600

function legacyCopy(value: string): boolean {
  try {
    const field = document.createElement("textarea")
    field.value = value
    field.setAttribute("readonly", "")
    field.style.position = "fixed"
    field.style.top = "0"
    field.style.left = "-9999px"
    field.style.opacity = "0"
    document.body.appendChild(field)
    field.select()
    field.setSelectionRange(0, value.length)
    const ok = document.execCommand("copy")
    document.body.removeChild(field)
    return ok
  } catch {
    return false
  }
}

/** True when the platform's copy shortcut is ⌘C rather than Ctrl+C. */
export function copyShortcut(): string {
  if (typeof navigator === "undefined") return "Ctrl+C"
  return /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "⌘C" : "Ctrl+C"
}

export function useCopyFeedback(resetMs = COPY_FEEDBACK_MS) {
  const [state, setState] = useState<CopyState>("idle")
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copy = useCallback(
    async (value: string): Promise<boolean> => {
      let ok = false
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value)
          ok = true
        }
      } catch {
        ok = false
      }
      if (!ok) ok = legacyCopy(value)

      setState(ok ? "copied" : "failed")
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setState("idle"), resetMs)
      return ok
    },
    [resetMs],
  )

  return {
    state,
    copied: state === "copied",
    failed: state === "failed",
    copy,
  } as const
}
