import * as React from "react"

import { PatchViewer } from "@kumi/ui/patch-viewer"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const PATCH = [
  "diff --git a/src/theme.ts b/src/theme.ts",
  "index 3f2a1b9..9c8d7e6 100644",
  "--- a/src/theme.ts",
  "+++ b/src/theme.ts",
  "@@ -1,3 +1,4 @@",
  ' import { theme } from "@kumi/tokens"',
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  '+export const telemetry = "openmono"',
  " export const radius = 8",
].join("\n")

export default function PatchViewerDemo() {
  const [round, setRound] = React.useState(0)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => {
    const applyButton = Array.from(rootRef.current?.querySelectorAll("button") ?? []).find((button) =>
      /Apply patch|Retry apply/.test(button.textContent ?? ""),
    )
    /* Ready -> applying -> applied, then remount for the next round. */
    if (applyButton) applyButton.click()
    else setRound((n) => n + 1)
  })

  return (
    <div ref={rootRef} {...loop} className="w-full max-w-2xl">
      <PatchViewer
        key={round}
        patch={PATCH}
        title="theme patch"
        onApply={async () => {
          await new Promise((resolve) => window.setTimeout(resolve, 700))
        }}
      />
    </div>
  )
}
