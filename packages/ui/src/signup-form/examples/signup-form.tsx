import * as React from "react"

import { SignupForm } from "@kumi/ui/signup-form"

/* Living preview: a calm autoplay that fills the form deterministically,
   submits it, then restarts. It pauses on hover/focus, hands over
   permanently on the first real pointer/key interaction, cleans up its
   timers, and stays static under prefers-reduced-motion. The programmatic
   steps dispatch only input/click events, never pointerdown/keydown, so
   they do not trigger the handover. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set
  if (setter) setter.call(input, value)
  else input.value = value
  input.dispatchEvent(new Event("input", { bubbles: true }))
}

export default function SignupFormDemo() {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const stageRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    const root = rootRef.current
    if (!root) return
    const stage = stageRef.current
    stageRef.current = (stage + 1) % 5
    const inputs = [...root.querySelectorAll<HTMLInputElement>("input")]
    const [name, email, password, confirm] = inputs
    if (stage === 0) {
      if (name) setInputValue(name, "Miko Kato")
      if (email) setInputValue(email, "miko@workspace.com")
    } else if (stage === 1) {
      if (password) setInputValue(password, "Password1!")
      if (confirm) setInputValue(confirm, "Password1!")
    } else if (stage === 2) {
      root.querySelector<HTMLElement>('[role="checkbox"]')?.click()
    } else if (stage === 3) {
      root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click()
    } else {
      const restart = [...root.querySelectorAll("button")].find((button) =>
        /create another account/i.test(button.textContent ?? ""),
      )
      restart?.click()
    }
  })

  return (
    <div ref={rootRef} {...loop} className="w-full max-w-sm">
      <SignupForm />
    </div>
  )
}
