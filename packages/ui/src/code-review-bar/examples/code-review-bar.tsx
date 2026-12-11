import * as React from "react"

import { CodeReviewBar } from "@kumi/ui/code-review-bar"

const LOOP_MS = 2600

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export function CodeReviewBarExample() {
  const [lastAction, setLastAction] = React.useState("No action taken yet")
  const [resetKey, setResetKey] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const autoClickRef = React.useRef(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % 4
      const step = stepRef.current
      const bar = rootRef.current?.querySelector('[data-slot="code-review-bar"]')
      const clickByText = (text: string) => {
        const btn = Array.from(bar?.querySelectorAll("button") ?? []).find(
          (b) => b.textContent?.trim() === text,
        )
        if (btn) {
          autoClickRef.current = true
          btn.click()
          autoClickRef.current = false
        }
      }
      if (step === 1) clickByText("Approve")
      else if (step === 2) clickByText("Request changes")
      else if (step === 3) {
        setResetKey((key) => key + 1)
        setLastAction("No action taken yet")
      }
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  const handOver = () => {
    if (autoClickRef.current) {
      autoClickRef.current = false
      return
    }
    setAuto(false)
  }

  return (
    <div
      ref={rootRef}
      className="grid w-full max-w-md gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={handOver}
    >
      <CodeReviewBar
        key={resetKey}
        onApprove={() => setLastAction("Approve submitted")}
        onRequestChanges={() => setLastAction("Changes requested")}
        onComment={() => setLastAction("Comment composer opened")}
      />
      <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground" role="status">
        LAST ACTION: {lastAction.toUpperCase()}
      </p>
      <CodeReviewBar title="Closed review" disabled />
    </div>
  )
}

export default CodeReviewBarExample
