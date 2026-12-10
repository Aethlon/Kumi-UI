import * as React from "react"

import {
  TestResultsCard,
  type TestResultsCardTest,
  type TestResultsCardTestState,
} from "@kumi/ui/test-results-card"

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

const TESTS: TestResultsCardTest[] = [
  { id: "t1", name: "DiffViewerPro renders gutter numbers", state: "pass", duration: "812ms" },
  { id: "t2", name: "PatchView copies patch text", state: "pass", duration: "204ms" },
  { id: "t3", name: "BranchPanel selects a branch", state: "fail", duration: "1.2s", error: "expected feat to be selected, got main" },
  { id: "t4", name: "PrStatus rerun queue", state: "pass", duration: "96ms" },
  { id: "t5", name: "visual regression (baselines pending)", state: "skip" },
]

const CYCLE: TestResultsCardTestState[] = ["pass", "fail", "skip"]

export default function TestResultsCardDemo() {
  const [tests, setTests] = React.useState(TESTS)
  const living = useLivingDemo(() =>
    setTests((current) =>
      current.map((test, index) => {
        if (index !== 2) return test
        const next = CYCLE[(CYCLE.indexOf(test.state) + 1) % CYCLE.length] ?? "pass"
        return { ...test, state: next }
      }),
    ),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="w-full max-w-md"
    >
      <TestResultsCard tests={tests} title="diff-viewer-pro suite" />
    </div>
  )
}
