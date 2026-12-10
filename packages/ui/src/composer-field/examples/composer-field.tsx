import * as React from "react"

import { ComposerField } from "@kumi/ui/composer-field"

const FRAMES = [
  "Queue is green, shipping at noon.",
  "Reviewed the handoff draft.",
  "Near the limit: this frame shows the counter tone.",
  "",
]

export default function ComposerFieldDemo() {
  const [value, setValue] = React.useState(FRAMES[0])
  const [sent, setSent] = React.useState<string[]>([])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(0)
  const lastTextRef = React.useRef(FRAMES[0])
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      const frame = FRAMES[stepRef.current]
      if (frame === "") {
        const text = lastTextRef.current.trim()
        if (text) setSent((current) => [...current.slice(-2), text])
        setValue("")
      } else {
        lastTextRef.current = frame
        setValue(frame)
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

  function submit(text: string) {
    setHanded(true)
    setSent((current) => [...current.slice(-2), text])
    setValue("")
  }

  return (
    <div
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onInputCapture={() => setHanded(true)}
    >
      <div className="rounded-lg border border-border/35 bg-card p-1.5">
        <ComposerField
          value={value}
          onValueChange={(next) => {
            setHanded(true)
            setValue(next)
          }}
          onSubmit={submit}
          label="Draft message"
          placeholder="Type, then press Enter…"
          maxLength={280}
        />
      </div>
      <div className="flex flex-col gap-1 px-1">
        <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {value.trim() ? value.length + " chars typed" : "empty · send is a no-op"}
        </p>
        {sent.map((text, index) => (
          <p key={index} className="text-sm font-normal text-foreground">
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}
