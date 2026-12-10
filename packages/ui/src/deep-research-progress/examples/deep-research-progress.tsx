import { useEffect, useState } from "react"

import { DeepResearchProgress } from "@kumi/ui/deep-research-progress"

const SECTIONS = [
  { id: "sec1", title: "1. Root cause timeline", sourceIds: ["s2"] },
  { id: "sec2", title: "2. Jitter & cap analysis", sourceIds: ["s1", "s3"] },
  { id: "sec3", title: "3. Rollout verification", sourceIds: ["s2", "s3"] },
]

export default function DeepResearchProgressDemo() {
  const [step, setStep] = useState(0)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setStep((value) => (value + 1) % SECTIONS.length), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  return (
    <div
      className="w-full max-w-2xl"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DeepResearchProgress
        title="Deep research"
        subtitle="Select a source to trace citations"
        sources={[
          { id: "s1", title: "AWS backoff guidelines", host: "docs.aws" },
          { id: "s2", title: "Trace #A013F spans", host: "otel.local" },
          { id: "s3", title: "PR #412 circuit spec", host: "github" },
        ]}
        sections={SECTIONS.map((section, index) => ({
          ...section,
          status: (index < step ? "done" : index === step ? "writing" : "pending") as
            | "done"
            | "writing"
            | "pending",
        }))}
      />
    </div>
  )
}
