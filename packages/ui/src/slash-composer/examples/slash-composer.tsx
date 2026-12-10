import * as React from "react"

import { SlashComposer } from "@kumi/ui/slash-composer"

const FRAMES = [
  "Meeting notes\n",
  "Meeting notes\n/he",
  "Meeting notes\n/todo",
  "Meeting notes\n- follow up on the relay",
]

/* Living preview: types through slash frames on a calm cadence so the inline
   block panel opens and closes on its own. It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. */
export function SlashComposerExample() {
  const [text, setText] = React.useState(FRAMES[0])
  const frameRef = React.useRef(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      frameRef.current = (frameRef.current + 1) % FRAMES.length
      setText(FRAMES[frameRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="flex w-full max-w-xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <SlashComposer label="Write with blocks" value={text} onValueChange={setText} />
      <SlashComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default SlashComposerExample
