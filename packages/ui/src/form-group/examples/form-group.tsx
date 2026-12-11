import * as React from "react"

import { FormGroup } from "@kumi/ui/form-group"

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

const OPTIONS = ["Digest", "Weekly report", "Mentions only"] as const

const PRESETS: string[][] = [
  OPTIONS.filter((option) => option === "Digest"),
  [...OPTIONS],
  OPTIONS.filter((option) => option !== "Weekly report"),
]

export function FormGroupExample() {
  const [stage, setStage] = React.useState(0)
  const [selected, setSelected] = React.useState<string[]>(PRESETS[0])
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setSelected(PRESETS[next])
  })

  function toggle(option: string) {
    setSelected((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
    )
  }

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <FormGroup legend="Email notifications" description="Choose what lands in your inbox.">
        <div className="grid gap-2">
          {OPTIONS.map((option) => {
            const checked = selected.includes(option)
            return (
              <label
                key={option}
                className="flex min-h-11 cursor-pointer touch-manipulation items-center gap-2.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/40 focus-within:bg-muted/40"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(option)}
                  className="size-4 shrink-0 accent-[var(--brand)]"
                />
                <span className="min-w-0 flex-1">{option}</span>
                <span
                  key={checked ? "on" : "off"}
                  className="s02-pop-in inline-block font-dotmatrix text-xs text-muted-foreground"
                >
                  {checked ? "ON" : "OFF"}
                </span>
              </label>
            )
          })}
        </div>
      </FormGroup>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {selected.length}/3 on
      </p>
    </div>
  )
}

export default FormGroupExample
