import * as React from "react"

import { InputBar } from "@kumi/ui/input-bar"

/* Living example: the filter query cycles through the search InputBar, so the
   match chips change on their own. Pauses on hover/focus, hands over
   permanently on first press, static under prefers-reduced-motion. */
const QUERIES = ["", "design", "tokens", "zzz"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function InputBarDemo() {
  const [value, setValue] = React.useState("")
  const [items, setItems] = React.useState<string[]>(["design-system", "tokens", "motion", "accessibility"])
  const [query, setQuery] = React.useState("")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % QUERIES.length
      setQuery(QUERIES[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  function add(text: string) {
    setItems((current) => [...current, text])
    setValue("")
  }

  const matches = query.trim()
    ? items.filter((item) => item.includes(query.trim().toLowerCase()))
    : items

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <InputBar
        value={value}
        onValueChange={setValue}
        onSubmit={add}
        label="Tag name"
        placeholder="Add a tag and press Enter…"
      />
      <InputBar
        variant="search"
        value={query}
        onValueChange={setQuery}
        label="Filter tags"
        showSubmit={false}
      />
      <div key={query} className="s02-list-in flex flex-wrap gap-1.5 px-1" aria-live="polite">
        {matches.map((item) => (
          <span
            key={item}
            className="inline-flex rounded-md bg-muted px-2 py-1 font-dotmatrix text-[0.7rem] text-foreground"
          >
            {item}
          </span>
        ))}
        {matches.length === 0 ? (
          <span className="font-dotmatrix text-[0.7rem] text-muted-foreground">no matches</span>
        ) : null}
      </div>
    </div>
  )
}
