import * as React from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@kumi/ui/input-group"
import { Kbd } from "@kumi/ui/kbd"

const QUERY_STAGES = ["", "relay", "vector store", "north dock"]

/* Living preview: a calm autoplay of the primary state change (the
   search field fills in). It pauses on hover/focus, hands over
   permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

export default function InputGroupDemo() {
  const [query, setQuery] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % QUERY_STAGES.length
    setQuery(QUERY_STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid max-w-sm gap-3">
      <InputGroup>
        <InputGroupInput
          aria-label="Search relays"
          placeholder="Search relays"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Vector store" placeholder="Vector store" />
        <InputGroupAddon align="inline-end">⌘K</InputGroupAddon>
      </InputGroup>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {query ? `FILTER “${query.toUpperCase()}”` : "TYPE TO FILTER RELAYS"}
      </p>
    </div>
  )
}
