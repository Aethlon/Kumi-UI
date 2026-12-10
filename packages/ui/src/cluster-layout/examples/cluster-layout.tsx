import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { ClusterLayout } from "@kumi/ui/cluster-layout"

type Justify = "start" | "center" | "between"

const JUSTIFY_ORDER: Justify[] = ["start", "center", "between"]

const TAGS = ["Routing", "Telemetry", "Reduced-motion", "Obsidian", "Dotmatrix", "WCAG 2.2"]

/* Living preview: the cluster re-justifies and moves its selection on a calm
   deterministic loop. It pauses on hover/focus, hands over on the first
   interaction and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const id = window.setInterval(() => stepRef.current(), delay)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reduced, delay])

  return {
    props: {
      "data-autoplay": handedOver
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "running",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      onPointerDown: () => setHandedOver(true),
      onClick: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function ClusterLayoutDemo() {
  const [justify, setJustify] = React.useState<Justify>("start")
  const [selected, setSelected] = React.useState<string[]>(["Routing"])
  const loop = useLivingLoop(() => {
    setJustify((value) => JUSTIFY_ORDER[(JUSTIFY_ORDER.indexOf(value) + 1) % JUSTIFY_ORDER.length])
    setSelected((current) => {
      const index = TAGS.indexOf(current[0] ?? TAGS[0])
      return [TAGS[(index + 1) % TAGS.length]]
    })
  })

  function toggleTag(tag: string) {
    setSelected((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    )
  }

  return (
    <div {...loop.props} className="flex w-full min-w-0 flex-col gap-3">
      <ClusterLayout justify={justify} size="sm">
        {TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={selected.includes(tag)}
            onClick={() => toggleTag(tag)}
            className="max-sm:min-h-11 rounded-full outline-none transition-transform duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
          >
            <Badge variant={selected.includes(tag) ? "default" : "outline"}>{tag}</Badge>
          </button>
        ))}
      </ClusterLayout>
      <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {selected.length} selected Â· justify {justify}
      </span>
    </div>
  )
}
