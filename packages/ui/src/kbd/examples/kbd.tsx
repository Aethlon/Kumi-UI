import * as React from "react"

import { Kbd, KbdGroup } from "@kumi/ui/kbd"

const GROUPS = [
  ["⌘", "K"],
  ["Ctrl", "Shift", "S"],
  ["Esc", "Tab"],
] as const

const TOTAL = GROUPS.reduce((count, group) => count + group.length, 0)

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2400) {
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

export default function KbdDemo() {
  const [pressedIndex, setPressedIndex] = React.useState(0)
  const loop = useLivingLoop(() => setPressedIndex((index) => (index + 1) % TOTAL))

  const flat = GROUPS.flat()
  const pressedKey = flat[pressedIndex]

  let cursor = -1

  return (
    <div className="flex w-full min-w-0 flex-col gap-3" {...loop}>
      <div className="flex flex-wrap items-center gap-3">
        {GROUPS.map((group, groupIndex) => (
          <KbdGroup key={groupIndex}>
            {group.map((key) => {
              cursor += 1
              const pressed = cursor === pressedIndex
              return (
                <Kbd key={key} data-pressed={pressed || undefined}>
                  {key}
                </Kbd>
              )
            })}
          </KbdGroup>
        ))}
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Pressed {pressedKey}
      </p>
    </div>
  )
}
