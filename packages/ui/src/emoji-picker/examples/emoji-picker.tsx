import * as React from "react"

import { EmojiPicker } from "@kumi/ui/emoji-picker"

/* Living example: the selected emoji cycles calmly until the user takes
   over. Pauses on hover/focus, hands over permanently on first press, and
   stays static under prefers-reduced-motion. */
const CYCLE = ["\u{1F600}", "\u{1F680}", "\u2764\uFE0F", "\u{1F525}", "\u{1F44D}"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function EmojiPickerDemo() {
  const [last, setLast] = React.useState<string>("")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setLast(CYCLE[stepRef.current % CYCLE.length])
      stepRef.current += 1
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex flex-wrap items-center gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <EmojiPicker
        onSelect={(char) => {
          setStopped(true)
          setLast(char)
        }}
      />
      <span key={last} aria-hidden className="s02-pop-in text-xl">
        {last || "\u{1F642}"}
      </span>
      <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {last ? `SELECTED ${last}` : "NO SELECTION"}
      </span>
    </div>
  )
}
