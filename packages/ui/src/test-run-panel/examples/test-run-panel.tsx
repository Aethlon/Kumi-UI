import * as React from "react"

import { TestRunPanel, type TestRunPanelSuite } from "@kumi/ui/test-run-panel"

const INITIAL: TestRunPanelSuite[] = [
  { id: "unit", name: "unit", passed: 118, failed: 2, skipped: 1, duration: "12.4s" },
  { id: "arch", name: "architecture", passed: 6, failed: 0, duration: "1.1s" },
  { id: "interactions", name: "interactions", passed: 3, failed: 0, total: 5, state: "running", duration: "…" },
]

export default function TestRunPanelDemo() {
  const [suites, setSuites] = React.useState<TestRunPanelSuite[]>(INITIAL)
  const [running, setRunning] = React.useState(false)
  const [note, setNote] = React.useState("Run #412 · unit + architecture")

  function rerun() {
    setRunning(true)
    setNote("Re-running failed suites")
    setSuites((prev) =>
      prev.map((s) => (s.failed > 0 || s.state === "running" ? { ...s, state: "running" as const, failed: 0 } : s)),
    )
    window.setTimeout(() => {
      setSuites((prev) =>
        prev.map((s) => (s.state === "running" ? { ...s, state: "pass" as const, duration: "3.2s" } : s)),
      )
      setRunning(false)
      setNote("Re-run complete · all suites passing")
    }, 900)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <TestRunPanel suites={suites} running={running} onRerun={rerun} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
