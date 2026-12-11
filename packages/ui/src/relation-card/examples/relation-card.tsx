import * as React from "react"

import { RelationCard } from "@kumi/ui/relation-card"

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

const RELATIONS = [
  { subject: "Atlas Agent", predicate: "built by", objectLabel: "Kumi Studio", confidence: 0.94, source: "DOC-118" },
  { subject: "Mira Chen", predicate: "works at", objectLabel: "Kumi Studio", confidence: 0.88, source: "DOC-204" },
  { subject: "Atlas Agent", predicate: "hosted in", objectLabel: "Berlin", confidence: 0.62, source: "RUN-881" },
]

export default function RelationCardDemo() {
  const [selected, setSelected] = React.useState(0)
  const loop = useLivingLoop(() => setSelected((value) => (value + 1) % RELATIONS.length))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-lg gap-2">
      {RELATIONS.map((relation, index) => (
        <RelationCard
          key={`${relation.subject}-${relation.predicate}-${relation.objectLabel}`}
          {...relation}
          selected={selected === index}
          onSelect={() => {
            loop.handOver()
            setSelected(index)
          }}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED · {RELATIONS[selected].subject.toUpperCase()}{" "}
        {RELATIONS[selected].predicate.toUpperCase()}{" "}
        {RELATIONS[selected].objectLabel.toUpperCase()}
      </p>
    </div>
  )
}
