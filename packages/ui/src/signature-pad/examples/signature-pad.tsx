import * as React from "react"

import { SignaturePad } from "@kumi/ui/signature-pad"

/* Living preview: a calm autoplay that draws deterministic strokes on the
   pad, then clears it. It pauses on hover/focus, hands over permanently on
   the first real pointer/key interaction, cleans up its timers, and stays
   static under prefers-reduced-motion. */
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

function dispatchPointer(canvas: HTMLCanvasElement, type: string, x: number, y: number) {
  const rect = canvas.getBoundingClientRect()
  const width = rect.width || 720
  const height = rect.height || 288
  const init: PointerEventInit = {
    bubbles: true,
    cancelable: true,
    pointerId: 7,
    pointerType: "pen",
    isPrimary: true,
    clientX: rect.left + width * x,
    clientY: rect.top + height * y,
  }
  try {
    const event = new PointerEvent(type, init)
    // Mark synthetic demo strokes so the wrapper's handover handler ignores
    // them; only a real user's pointerdown hands the demo over.
    Object.defineProperty(event, "__kumiLivingDemo", { value: true })
    canvas.dispatchEvent(event)
  } catch {
    /* PointerEvent unavailable: jsdom and some engines reject it; the demo
       simply stays unsigned there instead of failing to render. */
  }
}

function drawStroke(canvas: HTMLCanvasElement, yBase: number) {
  dispatchPointer(canvas, "pointerdown", 0.12, yBase)
  dispatchPointer(canvas, "pointermove", 0.38, yBase - 0.12)
  dispatchPointer(canvas, "pointermove", 0.62, yBase + 0.1)
  dispatchPointer(canvas, "pointermove", 0.88, yBase - 0.04)
  dispatchPointer(canvas, "pointerup", 0.88, yBase - 0.04)
}

export default function SignaturePadExample() {
  const [count, setCount] = React.useState(0)
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const stageRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    const root = rootRef.current
    if (!root) return
    const canvas = root.querySelector<HTMLCanvasElement>('[data-slot="signature-pad-canvas"]')
    if (!canvas) return
    const stage = stageRef.current
    stageRef.current = (stage + 1) % 3
    if (stage === 0) {
      drawStroke(canvas, 0.42)
    } else if (stage === 1) {
      drawStroke(canvas, 0.68)
    } else {
      const clear = [...root.querySelectorAll("button")].find((button) =>
        /clear signature/i.test(button.textContent ?? ""),
      )
      clear?.click()
    }
  })

  const { onPointerDown: loopPointerDown, ...loopProps } = loop

  return (
    <div
      ref={rootRef}
      {...loopProps}
      onPointerDown={(event) => {
        const native = event.nativeEvent as PointerEvent & { __kumiLivingDemo?: boolean }
        if (!native.__kumiLivingDemo) loopPointerDown()
      }}
      className="grid w-full max-w-xl gap-3"
    >
      <SignaturePad onStrokeCountChange={setCount} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {count} {count === 1 ? "stroke" : "strokes"} captured
      </p>
    </div>
  )
}
