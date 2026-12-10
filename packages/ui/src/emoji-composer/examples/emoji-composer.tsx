import * as React from "react"

import { EmojiComposer } from "@kumi/ui/emoji-composer"

const FRAMES = [
  "Great work team",
  "Great work team 🚀",
  "Great work team 🚀 🎉",
  "Great work team 🚀 🎉 ✅",
  "",
]

export function EmojiComposerExample() {
  const [text, setText] = React.useState(FRAMES[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(0)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      setText(FRAMES[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <EmojiComposer
        label="Add emoji"
        value={text}
        onValueChange={(next) => {
          setHanded(true)
          setText(next)
        }}
      />
      <EmojiComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default EmojiComposerExample
