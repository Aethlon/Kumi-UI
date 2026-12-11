import * as React from "react"

import { SearchIcon, XIcon } from "@kumi/icons"
import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { InputAdornment } from "@kumi/ui/input-adornment"

const QUERY_STAGES = ["", "INV-2042", "relay", "north dock"]

/* Living preview: a calm autoplay of the primary state change (the
   search value cycles, swapping the count for a clear button). It
   pauses on hover/focus, hands over permanently on the first
   interaction, and stays static under prefers-reduced-motion. */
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

export function InputAdornmentExample() {
  const [query, setQuery] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % QUERY_STAGES.length
    setQuery(QUERY_STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="input-adornment-search">Search invoices</FieldLabel>
        <InputAdornment
          start={<SearchIcon aria-hidden="true" />}
          end={
            query ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Clear search"
                className="s02-pop-in min-h-11 min-w-11 touch-manipulation transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-6 sm:min-w-6"
                onClick={() => setQuery("")}
              >
                <XIcon aria-hidden="true" />
              </Button>
            ) : (
              <span className="font-dotmatrix text-xs">{query.length}</span>
            )
          }
        >
          <Input
            id="input-adornment-search"
            type="search"
            value={query}
            placeholder="Invoice number or customer"
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputAdornment>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {query ? `SEARCHING “${query.toUpperCase()}”` : "TYPE TO FILTER"}
        </p>
      </div>
    </div>
  )
}

export default InputAdornmentExample
