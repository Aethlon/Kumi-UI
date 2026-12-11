import { useEffect, useRef, useState } from "react"

import { MaskEditor, type MaskViewMode } from "@kumi/ui/mask-editor"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  mode: MaskViewMode
  inverted: boolean
}

const STEPS: { mode: MaskViewMode; opacity: number; inverted: boolean }[] = [
  { mode: "overlay", opacity: 65, inverted: false },
  { mode: "mask", opacity: 100, inverted: false },
  { mode: "overlay", opacity: 40, inverted: true },
  { mode: "original", opacity: 65, inverted: false },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function MaskEditorDemo() {
  const v = useDemoValues<Values>("mask-editor")
  const [mode, setMode] = useState<MaskViewMode>(v.mode)
  const [opacity, setOpacity] = useState(65)
  const [inverted, setInverted] = useState(v.inverted)
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false)

  /* Customize changes (below the stage) sync the demo and hand it over.
     The previous-value guards keep the mount pass from stopping autoplay. */
  const previousMode = useRef(v.mode)
  const previousInverted = useRef(v.inverted)
  useEffect(() => {
    if (previousMode.current === v.mode) return
    previousMode.current = v.mode
    setMode(v.mode)
    setStopped(true)
  }, [v.mode])
  useEffect(() => {
    if (previousInverted.current === v.inverted) return
    previousInverted.current = v.inverted
    setInverted(v.inverted)
    setStopped(true)
  }, [v.inverted])

  /* Living example: step through view modes every 2.6s, pausing on
     hover/focus and handing over permanently on interaction. */
  useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    let step = 0
    const timer = window.setInterval(() => {
      step = (step + 1) % STEPS.length
      const next = STEPS[step]
      if (!next) return
      setMode(next.mode)
      setOpacity(next.opacity)
      setInverted(next.inverted)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="w-full min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <MaskEditor
        title="Subject mask"
        mode={mode}
        opacity={opacity}
        inverted={inverted}
        coverage={inverted ? 66 : 34}
        onModeChange={(next) => {
          setStopped(true)
          setMode(next)
        }}
        onOpacityChange={(next) => {
          setStopped(true)
          setOpacity(next)
        }}
        onInvertedChange={(next) => {
          setStopped(true)
          setInverted(next)
        }}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-muted">
          <span className="absolute top-[14%] left-[38%] size-[24%] rounded-full bg-accent" />
          <span className="absolute top-[38%] left-[26%] h-[52%] w-[48%] rounded-t-full bg-accent" />
          <span className="absolute right-[8%] bottom-[12%] size-[16%] rounded-full bg-rx-amber/60" />
          <span className="absolute inset-x-0 bottom-[10%] h-px bg-border/70" />
        </div>
      </MaskEditor>
    </div>
  )
}
