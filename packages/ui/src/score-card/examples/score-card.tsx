import { useState } from "react"
import { Minus, Plus } from "@phosphor-icons/react"

import { ScoreCard } from "@kumi/ui/score-card"

import { Button } from "../../button/button"

export function ScoreCardExample() {
  const [score, setScore] = useState(84)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ScoreCard label="Release readiness" score={score} delta={score - 79} deltaLabel="vs last release" caption="Gate: 75 or above to ship." />
      <div className="flex items-center gap-2">
        <Button type="button" size="icon-sm" variant="outline" aria-label="Decrease score" onClick={() => setScore((v) => Math.max(0, v - 5))}>
          <Minus size={14} weight="light" aria-hidden />
        </Button>
        <Button type="button" size="icon-sm" variant="outline" aria-label="Increase score" onClick={() => setScore((v) => Math.min(100, v + 5))}>
          <Plus size={14} weight="light" aria-hidden />
        </Button>
      </div>
      <ScoreCard label="Vendor quality" score={52} delta={-3} deltaLabel="vs last quarter" />
    </div>
  )
}

export default ScoreCardExample
