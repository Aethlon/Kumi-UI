import { useState } from "react"
import { ArrowCounterClockwise, Pause, Play } from "@phosphor-icons/react"

import { Countdown } from "@kumi/ui/countdown"

const buttonClass =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"

export default function CountdownDemo() {
  const [target, setTarget] = useState(() => Date.now() + 1000 * 60 * 2 + 1000 * 35)
  const [paused, setPaused] = useState(false)

  return (
    <div className="flex flex-col items-start gap-4">
      <Countdown target={target} label="Launch window" paused={paused} />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className={buttonClass}
        >
          {paused ? (
            <>
              <Play size={14} weight="light" aria-hidden /> Resume
            </>
          ) : (
            <>
              <Pause size={14} weight="light" aria-hidden /> Pause
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            setTarget(Date.now() + 1000 * 60 * 2 + 1000 * 35)
            setPaused(false)
          }}
          className={buttonClass}
        >
          <ArrowCounterClockwise size={14} weight="light" aria-hidden /> Reset
        </button>
      </div>
    </div>
  )
}
