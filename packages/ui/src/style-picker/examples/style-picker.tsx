import * as React from "react"

import { StylePicker } from "@kumi/ui/style-picker"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  disabled: boolean
}

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const ORDER = ["photographic", "anime", "3d", "pixel", "watercolor", "cinematic"] as const

function StylePickerExample() {
  const v = useDemoValues<Values>("style-picker")
  const [style, setStyle] = React.useState<string>("photographic")
  const loop = useLivingLoop(() => {
    setStyle((current) => {
      const index = ORDER.indexOf(current as (typeof ORDER)[number])
      return ORDER[(index + 1) % ORDER.length] ?? ORDER[0]
    })
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-3">
      <StylePicker
        value={style}
        onValueChange={setStyle}
        variant={v.variant}
        disabled={v.disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-dotmatrix uppercase">Style · {style}</Badge>
      </div>
    </div>
  )
}

export { StylePickerExample }
export default StylePickerExample
