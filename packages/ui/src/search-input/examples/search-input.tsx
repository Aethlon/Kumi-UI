import * as React from "react"

import { SearchInput } from "@kumi/ui/search-input"

const RELAYS = [
  { id: "#A013F", label: "Reflow oven M2" },
  { id: "#B77C2", label: "Conveyor belt 4" },
  { id: "#C0FFE", label: "Curing kiln 1" },
]

const QUERIES = ["", "oven", "belt", "kiln"] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SearchInputDemo() {
  const [query, setQuery] = React.useState<string>("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % QUERIES.length
    setQuery(QUERIES[stageRef.current])
  })
  const matches = query
    ? RELAYS.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.id.toLowerCase().includes(query.toLowerCase()),
      )
    : RELAYS

  return (
    <div {...loop} className="grid w-full max-w-sm gap-2.5">
      <SearchInput
        value={query}
        onValueChange={setQuery}
        shortcut="/"
        placeholder="Search relays…"
        aria-label="Search relays"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {matches.length} {matches.length === 1 ? "RESULT" : "RESULTS"}
        {query ? " · ESC TO CLEAR" : " · TYPE TO FILTER"}
      </p>
      <ul className="grid gap-1">
        {matches.map((item) => (
          <li key={item.id} className="flex items-baseline justify-between gap-2 text-sm font-normal">
            <span className="text-foreground">{item.label}</span>
            <span className="font-dotmatrix text-xs text-muted-foreground">{item.id}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
