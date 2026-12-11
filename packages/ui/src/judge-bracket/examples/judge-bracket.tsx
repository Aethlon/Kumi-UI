import * as React from "react"

import { JudgeBracket, type JudgeMatch } from "@kumi/ui/judge-bracket"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const MATCHES: JudgeMatch[] = [
  {
    id: "m1",
    round: "Semifinal 1",
    candidateA: { name: "Draft A · concise", score: 9.2, excerpt: "Caps retries at 5 with jitter and early bailout on 4xx." },
    candidateB: { name: "Draft B · verbose", score: 7.8, excerpt: "Retries every non-200 status across 12 linear attempts." },
    winner: "A",
    reason: "Draft A avoids retry storms on client 4xx responses while keeping idempotency intact.",
  },
  {
    id: "m2",
    round: "Semifinal 2",
    candidateA: { name: "Draft C · strict", score: 8.6, excerpt: "Guards malformed header payloads before circuit breaker opens." },
    candidateB: { name: "Draft D · fallback", score: 8.1, excerpt: "Logs timeout warnings without bounding queue depth." },
    winner: "A",
    reason: "Draft C validates boundary inputs earlier in the middleware chain.",
  },
  {
    id: "m3",
    round: "Final",
    candidateA: { name: "Draft A · concise", score: 9.4, excerpt: "Caps retries at 5 with jitter and early bailout on 4xx." },
    candidateB: { name: "Draft C · strict", score: 8.9, excerpt: "Guards malformed header payloads before circuit breaker opens." },
    winner: "B",
    reason: "Draft C wins the final on earlier boundary validation in the middleware chain.",
  },
]

export default function JudgeBracketDemo() {
  const [selectedId, setSelectedId] = React.useState<string>("m1")
  const [last, setLast] = React.useState("m1")
  const loop = useLivingLoop(() => {
    const index = MATCHES.findIndex((match) => match.id === selectedId)
    const next = MATCHES[(index + 1) % MATCHES.length] ?? MATCHES[0]
    if (next) {
      setSelectedId(next.id)
      setLast(next.id)
    }
  })
  const selected = MATCHES.find((match) => match.id === selectedId)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <JudgeBracket
        matches={MATCHES}
        selectedId={selectedId}
        onSelectMatch={(match) => {
          setSelectedId(match.id)
          setLast(match.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
        {selected ? ` · ${selected.round.toUpperCase()}` : ""}
      </p>
    </div>
  )
}
