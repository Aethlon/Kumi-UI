import * as React from "react"

import { CompactComposer } from "@kumi/ui/compact-composer"

const PHRASES = [
  "Handoff: the queue is green, shipping at noon.",
  "Reviewed the draft — looks ready to send.",
  "Follow up after standup with the deploy notes.",
]

export default function CompactComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [value, setValue] = React.useState(PHRASES[0])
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
      stepRef.current = (stepRef.current + 1) % PHRASES.length
      setValue(PHRASES[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <CompactComposer
        label="Handoff note"
        value={value}
        onValueChange={(next) => {
          setHanded(true)
          setValue(next)
        }}
        onSubmit={(text) => setSent((current) => [...current.slice(-2), text])}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Sent messages">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
