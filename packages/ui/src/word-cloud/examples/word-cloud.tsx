import * as React from "react"

import { WordCloud, type WordCloudWord } from "@kumi/ui/word-cloud"

const WORDS: WordCloudWord[] = [
  { text: "observability", weight: 96, hint: "top term in support tickets" },
  { text: "latency", weight: 74 },
  { text: "tracing", weight: 61 },
  { text: "alerts", weight: 48 },
  { text: "retries", weight: 35 },
  { text: "dashboards", weight: 29 },
  { text: "slo", weight: 22 },
  { text: "errors", weight: 17 },
  { text: "logs", weight: 12 },
  { text: "metrics", weight: 9 },
]

const LOOP_MS = 2600

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: selection walks the cloud on a calm 2.6s loop so the sheen
   and the weight readout replay; hover/focus pauses it, and selecting a word
   hands the demo over to the user for good. Reduced motion pins the first
   word with no loop. */
export default function WordCloudDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const loopActive = !paused && !handedOver && !reduceMotion
  const selected = WORDS[index % WORDS.length]

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => setIndex((value) => value + 1), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [loopActive])

  return (
    <div
      data-example="word-cloud"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="w-full max-w-xl"
    >
      <WordCloud
        words={WORDS}
        selectedId={selected.text}
        onWordSelect={(word) => {
          setHandedOver(true)
          const next = WORDS.findIndex((entry) => entry.text === word.text)
          if (next >= 0) setIndex(next)
        }}
      />
    </div>
  )
}
