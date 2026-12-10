import * as React from "react"

import { SendButtonGroup } from "@kumi/ui/send-button-group"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

/* Living preview: opens the split menu and picks an option on a calm cadence
   so the staged enter/exit is visible. It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. */
export default function SendButtonGroupDemo() {
  const [log, setLog] = React.useState<string[]>([])
  const [loading, setLoading] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(0)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      const root = rootRef.current
      if (!root) return
      stepRef.current += 1
      if (stepRef.current % 2 === 1) {
        root.querySelector<HTMLButtonElement>('[aria-label="More send options"]')?.click()
      } else {
        const items = root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
        items[items.length - 1]?.click()
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  function sendNow() {
    setLog((current) => [`Sent now · ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`, ...current].slice(0, 3))
  }
  function schedule() {
    setLog((current) => [`Scheduled for 09:00 · queued`, ...current].slice(0, 3))
  }
  return (
    <div
      ref={rootRef}
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <div className="flex flex-wrap items-start gap-3">
        <SendButtonGroup
          disabled={disabled}
          loading={loading}
          onSend={() => {
            setLoading(true)
            window.setTimeout(() => {
              setLoading(false)
              sendNow()
            }, 700)
          }}
          onSchedule={schedule}
        />
        <span className="flex items-center gap-2 pt-1.5 text-xs font-normal text-muted-foreground">
          Queue
          <Badge variant="secondary" className="font-dotmatrix">
            {log.length}
          </Badge>
        </span>
      </div>
      {log.length > 0 ? (
        <ul className="grid gap-1" aria-live="polite">
          {log.map((entry, index) => (
            <li
              key={`${entry}-${index}`}
              className="s02-list-in rounded-lg border border-border/35 bg-card px-3 py-1.5 font-dotmatrix text-xs text-muted-foreground"
            >
              {entry}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">Send now, or open the chevron to schedule for later.</p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={loading} onClick={() => setLoading((v) => !v)}>
          {loading ? "Stop loading" : "Simulate loading"}
        </Button>
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable send" : "Disable send"}
        </Button>
      </div>
    </div>
  )
}
