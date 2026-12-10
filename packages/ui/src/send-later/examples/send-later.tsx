import * as React from "react"

import { SendLater } from "@kumi/ui/send-later"

/* Living preview: undoes and restores the queued row on a calm cadence so the
   state morph is visible. It pauses on hover/focus, hands over permanently on
   the first user interaction, and stays static under prefers-reduced-motion. */
export function SendLaterExample() {
  const [log, setLog] = React.useState("Nothing yet.")
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const stepRef = React.useRef(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      const root = rootRef.current
      if (!root) return
      stepRef.current += 1
      if (stepRef.current % 2 === 1) {
        root.querySelector<HTMLButtonElement>('[aria-label="Undo scheduled send"]')?.click()
      } else {
        const restore = Array.from(root.querySelectorAll<HTMLButtonElement>("button")).find(
          (button) => button.textContent?.trim() === "Restore",
        )
        restore?.click()
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  const tomorrowNine = new Date()
  tomorrowNine.setDate(tomorrowNine.getDate() + 1)
  tomorrowNine.setHours(9, 0, 0, 0)
  return (
    <div
      ref={rootRef}
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <SendLater
        message="Weekly digest — please review before it ships."
        scheduledFor={tomorrowNine}
        onUndo={() => setLog("Undone — message is back in the composer.")}
        onRestore={() => setLog("Restored to the send-later queue.")}
        onSendNow={() => setLog("Sent now instead of waiting.")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  )
}

export default SendLaterExample
