import { useEffect, useRef, useState } from "react"

import { SplitView } from "@kumi/ui/split-view"
import { Button } from "@kumi/ui/button"

const RATIOS = [50, 30, 70] as const

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function SplitViewExample() {
  const [ratio, setRatio] = useState(50)
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal")
  const [disabled, setDisabled] = useState(false)
  const loopIndex = useRef(0)
  const loop = useCalmLoop(() => {
    loopIndex.current = (loopIndex.current + 1) % RATIOS.length
    setRatio(RATIOS[loopIndex.current])
  })

  return (
    <div {...loop} className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant={orientation === "horizontal" ? "default" : "outline"} aria-pressed={orientation === "horizontal"} onClick={() => setOrientation("horizontal")}>
          Side by side
        </Button>
        <Button size="sm" variant={orientation === "vertical" ? "default" : "outline"} aria-pressed={orientation === "vertical"} onClick={() => setOrientation("vertical")}>
          Stacked
        </Button>
        {[25, 50, 75].map((preset) => (
          <Button key={preset} size="sm" variant="ghost" aria-pressed={ratio === preset} onClick={() => setRatio(preset)}>
            {preset}%
          </Button>
        ))}
        <Button size="sm" variant="ghost" aria-pressed={disabled} onClick={() => setDisabled((value) => !value)}>
          Locked: {disabled ? "on" : "off"}
        </Button>
      </div>
      <SplitView
        orientation={orientation}
        ratio={ratio}
        onRatioChange={setRatio}
        disabled={disabled}
        separatorLabel="Resize preview panes"
        className="h-64 rounded-lg border border-border/35"
        first={
          <div className="grid h-full gap-2 bg-card p-4">
            <p className="text-sm font-normal text-foreground">First pane</p>
            <p className="text-sm font-normal text-muted-foreground">Conversation list, file tree, or queue.</p>
            <p className="font-dotmatrix text-xs text-muted-foreground">DRAG OR USE ARROW KEYS</p>
          </div>
        }
        second={
          <div className="grid h-full gap-2 bg-muted/40 p-4">
            <p className="text-sm font-normal text-foreground">Second pane</p>
            <p className="text-sm font-normal text-muted-foreground">Detail, preview, or inspector content.</p>
            <p className="font-dotmatrix text-xs text-muted-foreground">SHARES THE REMAINING SPACE</p>
          </div>
        }
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        FIRST PANE: {Math.round(ratio)}% - {orientation.toUpperCase()}
      </p>
    </div>
  )
}
