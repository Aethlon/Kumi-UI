import * as React from "react"

import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"

import { QuotaMeter } from "@kumi/ui/quota-meter"

const LIMIT = 2000
const STEP = 100
const INITIAL_USED = 1240

function QuotaMeterExample() {
  const [used, setUsed] = React.useState(INITIAL_USED)

  const ratio = used / LIMIT
  const status =
    ratio > 0.9
      ? { label: "Over quota", className: "text-rx-rose" }
      : ratio >= 0.7
        ? { label: "Approaching limit", className: "text-rx-amber" }
        : { label: "Healthy", className: "text-rx-emerald" }

  function decrease() {
    setUsed((current) => Math.max(0, current - STEP))
  }

  function increase() {
    setUsed((current) => Math.min(LIMIT, current + STEP))
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <QuotaMeter label="Monthly API quota" used={used} limit={LIMIT} unit="tokens" />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-11 min-w-11 px-0"
          onClick={decrease}
          disabled={used <= 0}
          aria-label="Decrease used tokens"
        >
          <span aria-hidden>−</span>
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-11 min-w-11 px-0"
          onClick={increase}
          disabled={used >= LIMIT}
          aria-label="Increase used tokens"
        >
          <span aria-hidden>+</span>
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => setUsed(INITIAL_USED)}
          disabled={used === INITIAL_USED}
          className="min-h-11 sm:min-h-9"
        >
          Reset
        </Button>
        <p
          aria-live="polite"
          className={cn("ml-1 font-dotmatrix text-xs tracking-wider uppercase", status.className)}
        >
          {status.label}
        </p>
      </div>
    </div>
  )
}

export default QuotaMeterExample
