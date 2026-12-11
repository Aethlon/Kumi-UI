import * as React from "react"

import { StepperForm } from "@kumi/ui/stepper-form"

/* Living preview: a calm autoplay that walks the stepper deterministically
   (fill workspace, continue, pick a model, finish, start over). It pauses
   on hover/focus, hands over permanently on the first real pointer/key
   interaction, cleans up its timers, and stays static under
   prefers-reduced-motion. Programmatic steps dispatch only input/click
   events, never pointerdown/keydown, so they do not trigger handover. */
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

function findButton(root: HTMLElement, pattern: RegExp) {
  return [...root.querySelectorAll<HTMLButtonElement>("button")].find((button) =>
    pattern.test(button.textContent ?? ""),
  )
}

export default function StepperFormDemo() {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const stageRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    const root = rootRef.current
    if (!root) return
    const stage = stageRef.current
    stageRef.current = (stage + 1) % 6
    if (stage === 0) {
      const input = root.querySelector<HTMLInputElement>("input")
      if (input) setInputValue(input, "aethlon-ops")
    } else if (stage === 1 || stage === 3) {
      findButton(root, /continue/i)?.click()
    } else if (stage === 2) {
      findButton(root, /kumi-4\.5 haiku/i)?.click()
    } else if (stage === 4) {
      findButton(root, /finish/i)?.click()
    } else {
      findButton(root, /start over/i)?.click()
    }
  })

  return (
    <div ref={rootRef} {...loop} className="w-full max-w-md">
      <StepperForm />
    </div>
  )
}
