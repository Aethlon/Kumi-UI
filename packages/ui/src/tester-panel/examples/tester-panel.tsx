import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TesterPanel, type TesterCase } from "@kumi/ui/tester-panel"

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

const INITIAL: TesterCase[] = [
  { id: "t1", name: "rounds half-up at line total", suite: "pricing/round.test.ts", duration: "0.8s", status: "passed" },
  { id: "t2", name: "keeps multi-line totals stable", suite: "pricing/totals.test.ts", duration: "2.4s", status: "failed" },
  { id: "t3", name: "formats cents without drift", suite: "pricing/format.test.ts", duration: "1.1s", status: "running" },
  { id: "t4", name: "skips legacy invoice fixtures", suite: "billing/invoice.test.ts", status: "skipped" },
  { id: "t5", name: "rejects negative quantities", suite: "pricing/round.test.ts", status: "pending" },
]

const SEQUENCE: TesterCase["status"][] = ["pending", "running", "passed", "failed", "skipped"]

function nextStatus(status: TesterCase["status"]): TesterCase["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function TesterPanelExample() {
  const [cases, setCases] = React.useState(INITIAL)

  const living = useLivingDemo(() =>
    setCases((current) =>
      current.map((item) =>
        item.id === "t5" ? { ...item, status: nextStatus(item.status) } : item,
      ),
    ),
  )

  const advance = (id: string) => {
    living.handOver()
    setCases((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: nextStatus(c.status) } : c)),
    )
  }

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="flex w-full max-w-xl flex-col gap-2"
    >
      <TesterPanel
        title="Test results"
        subtitle="Advance a case to cycle pending, running, passed, failed, skipped"
        cases={cases}
        onAdvanceCase={advance}
      />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-11 sm:min-h-7"
          onClick={() => {
            living.handOver()
            setCases(INITIAL)
          }}
        >
          Reset results
        </Button>
      </div>
    </div>
  )
}

export default TesterPanelExample
