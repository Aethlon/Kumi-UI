import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ComposerField } from "@kumi/ui/composer-field"
import { ComposerFooterBar } from "@kumi/ui/composer-footer-bar"

const FRAMES = ["Type — watch the footer counter…", "Short draft", "A slightly longer draft that the footer counts", ""]

export default function ComposerFooterBarDemo() {
  const [value, setValue] = React.useState(FRAMES[0])
  const [sent, setSent] = React.useState("")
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
        setSent(lastTextRef.current.trim())
        setValue("")
      } else {
        lastTextRef.current = frame
        setValue(frame)
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced])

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
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <ComposerField
          value={value}
          onValueChange={(next) => {
            setHanded(true)
            setValue(next)
          }}
          onSubmit={(text) => {
            setHanded(true)
            setSent(text)
            setValue("")
          }}
          label="Draft message"
          placeholder="Type — watch the footer counter…"
        />
        <ComposerFooterBar
          counter={value.length > 0 ? value.length + "/280" : undefined}
          actions={
            <Button
              type="button"
              variant="ghost"
              size="xs"
              disabled={value.length === 0}
              onClick={() => {
                setHanded(true)
                setValue("")
              }}
              className="min-h-11 font-dotmatrix text-[0.65rem] sm:min-h-6"
            >
              clear
            </Button>
          }
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {sent ? "last sent: " + sent : "enter to send · footer tracks the draft"}
      </p>
    </div>
  )
}
