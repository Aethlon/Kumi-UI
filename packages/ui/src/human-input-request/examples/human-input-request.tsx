import * as React from "react"

import { HumanInputRequest } from "@kumi/ui/human-input-request"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const SAMPLE = "Restart after the next heartbeat window"

export default function HumanInputRequestDemo() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => {
    const host = hostRef.current
    if (!host) return
    const input = host.querySelector<HTMLInputElement>('input[aria-label="Your answer"]')
    if (input && input.value === "") {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set
      setter?.call(input, SAMPLE)
      input.dispatchEvent(new Event("input", { bubbles: true }))
      return
    }
    const buttons = [...host.querySelectorAll("button")]
    const undo = buttons.find((button) => button.textContent?.trim() === "Undo")
    if (undo) {
      undo.click()
      return
    }
    const send = buttons.find(
      (button) => button.textContent?.trim() === "Send" && !button.disabled,
    )
    send?.click()
  })

  return (
    <div
      ref={hostRef}
      className="grid w-full max-w-md gap-3"
      {...loop.pauseProps}
      onPointerDown={loop.engage}
      onKeyDown={loop.engage}
    >
      <HumanInputRequest
        prompt="The relay dropped twice. Restart it now, or wait for the next heartbeat window?"
        onSkip={() => undefined}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {loop.engaged ? "You have the controls" : "Autoplay: filling, sending, undoing"}
      </p>
    </div>
  )
}
