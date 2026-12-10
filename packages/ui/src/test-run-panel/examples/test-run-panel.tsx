import * as React from "react"

import { TestRunPanel, type TestRunPanelSuite } from "@kumi/ui/test-run-panel"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, handedOver, paused, reduced])
  return {
    status: handedOver ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "on",
    handOver: () => setHandedOver(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

const INITIAL: TestRunPanelSuite[] = [
  { id: "unit", name: "unit", passed: 118, failed: 2, skipped: 1, duration: "12.4s" },
  { id: "arch", name: "architecture", passed: 6, failed: 0, duration: "1.1s" },
  { id: "interactions", name: "interactions", passed: 3, failed: 0, total: 5, state: "running", duration: "…" },
]

export default function TestRunPanelDemo() {
  const [suites, setSuites] = React.useState<TestRunPanelSuite[]>(INITIAL)
  const [running, setRunning] = React.useState(false)
  const [note, setNote] = React.useState("Run #412 · unit + architecture")
  const timer = React.useRef<number | null>(null)

  React.useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )

  const living = useLivingDemo(() =>
    setSuites((current) =>
      current.map((suite) =>
        suite.id === "unit"
          ? { ...suite, failed: suite.failed > 0 ? 0 : 2, state: suite.failed > 0 ? "pass" : "fail" }
          : suite,
      ),
    ),
  )

  function rerun() {
    living.handOver()
    setRunning(true)
    setNote("Re-running failed suites")
    setSuites((prev) =>
      prev.map((s) => (s.failed > 0 || s.state === "running" ? { ...s, state: "running" as const, failed: 0 } : s)),
    )
    timer.current = window.setTimeout(() => {
      timer.current = null
      setSuites((prev) =>
        prev.map((s) => (s.state === "running" ? { ...s, state: "pass" as const, duration: "3.2s" } : s)),
      )
      setRunning(false)
      setNote("Re-run complete · all suites passing")
    }, 900)
  }

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <TestRunPanel suites={suites} running={running} onRerun={rerun} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
