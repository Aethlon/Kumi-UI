import * as React from "react"

import { RegexTester } from "@kumi/ui/regex-tester"

const SCENARIOS = [
  {
    pattern: "\\bRUN_\\d+\\b",
    text: "Watch RUN_007 and RUN_013 before the 08:41 sync.",
    flags: "g",
  },
  {
    pattern: "\\b\\w+@\\w+\\.com\\b",
    text: "Ping jane@example.com and ops@grid.io before 08:41.",
    flags: "g",
  },
  {
    pattern: "\\b\\d{2}:\\d{2}\\b",
    text: "Sync at 08:41, deploy at 13:05, cutoff 23:59.",
    flags: "g",
  },
] as const

export default function RegexTesterDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      setStep((current) => (current + 1) % SCENARIOS.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const scenario = SCENARIOS[step]
  return (
    <div
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <RegexTester
        key={step}
        defaultPattern={scenario.pattern}
        defaultText={scenario.text}
        defaultFlags={scenario.flags}
      />
    </div>
  )
}
