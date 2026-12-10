import * as React from "react"

import { ThinkingLoader } from "@kumi/ui/thinking-loader"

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

/* Living example: the loader itself cycles phases; hover/focus pauses it
   via the `paused` prop and a pointer/key press hands over for good.
   Reduced motion pins the first phase with no elapsed ticking. */
export default function ThinkingLoaderDemo() {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="flex flex-wrap items-start gap-3"
    >
      <ThinkingLoader
        paused={paused || handedOver}
        phases={[
          "Reading the prompt",
          "Planning the approach",
          "Checking the sources",
          "Drafting the reply",
        ]}
      />
    </div>
  )
}
