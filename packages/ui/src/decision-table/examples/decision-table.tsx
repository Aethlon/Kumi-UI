import { useEffect, useState } from "react"

import { DecisionTable } from "@kumi/ui/decision-table"

const RULES = [
  { values: ["starter", "< 100", "1–3"], output: "Shared pool, standard queue" },
  { values: ["growth", "100–1k", "4–20"], output: "Priority queue, 99.9% uptime" },
  { values: ["growth", "> 1k", "21+"], output: "Dedicated runners, review call" },
  { values: ["enterprise", "any", "any"], output: "Custom limits, SSO, audit log" },
]

export default function DecisionTableDemo() {
  const [matched, setMatched] = useState(2)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setMatched((value) => (value + 1) % RULES.length), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  return (
    <div
      className="w-full max-w-xl"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DecisionTable
        matchedIndex={matched}
        inputs={[{ name: "Plan" }, { name: "Runs / mo" }, { name: "Seats" }]}
        rules={RULES}
      />
    </div>
  )
}
