import * as React from "react"

import { InfiniteNav } from "@kumi/ui/infinite-nav"

const all = Array.from({ length: 16 }, (_, i) => "Event " + String(i + 1).padStart(2, "0"))
const batch = 4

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

export default function InfiniteNavExample() {
  const [count, setCount] = React.useState(batch)
  const [loading, setLoading] = React.useState(false)
  const countRef = React.useRef(batch)
  const loadingRef = React.useRef(false)
  const timeoutRef = React.useRef<number | null>(null)
  const hasMore = count < all.length

  const loadMore = React.useCallback(() => {
    if (loadingRef.current) return
    if (countRef.current >= all.length) {
      countRef.current = batch
      setCount(batch)
      return
    }
    loadingRef.current = true
    setLoading(true)
    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null
      countRef.current = Math.min(all.length, countRef.current + batch)
      setCount(countRef.current)
      loadingRef.current = false
      setLoading(false)
    }, 450)
  }, [])

  React.useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    },
    [],
  )

  const loop = useLivingLoop(loadMore)

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <ul className="s02-list-in flex flex-col gap-1">
        {all.slice(0, count).map((item) => (
          <li
            key={item}
            className="rounded-lg border border-border/35 bg-card px-3.5 py-2 text-sm font-normal text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
      <InfiniteNav onLoadMore={loadMore} hasMore={hasMore} loading={loading} />
      <p className="text-center font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {count} / {all.length} LOADED
      </p>
    </div>
  )
}

export { InfiniteNavExample }
