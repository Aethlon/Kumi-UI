import * as React from "react"

import { AspectPicker } from "@kumi/ui/aspect-picker"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  size: "md" | "sm"
  disabled: boolean
}

/* Living preview: a calm autoplay cycling the selected ratio. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

const STAGES = ["16:9", "1:1", "9:16", "4:3"] as const

function AspectPickerExample() {
  const v = useDemoValues<Values>("aspect-picker")
  const [aspect, setAspect] = React.useState("16:9")
  const [ratio, setRatio] = React.useState<[number, number]>([16, 9])
  const loop = useLivingLoop(() =>
    setAspect((value) => STAGES[(STAGES.indexOf(value as (typeof STAGES)[number]) + 1) % STAGES.length] ?? "16:9"),
  )

  React.useEffect(() => {
    const [w, h] = aspect.split(":").map(Number)
    setRatio([w ?? 1, h ?? 1])
  }, [aspect])

  function handle(id: string) {
    setAspect(id)
  }

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-3">
      <AspectPicker
        value={aspect}
        onValueChange={handle}
        size={v.size}
        disabled={v.disabled}
      />
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="rounded-lg border border-brand/60 bg-brand/10 transition-[width,height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ aspectRatio: `${ratio[0]} / ${ratio[1]}`, width: ratio[0] >= ratio[1] ? "10rem" : "5.625rem" }}
        />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          FRAME {aspect} · LIVE PREVIEW
        </p>
      </div>
    </div>
  )
}

export { AspectPickerExample }
export default AspectPickerExample
