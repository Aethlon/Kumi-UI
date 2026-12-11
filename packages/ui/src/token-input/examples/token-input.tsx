import * as React from "react"

import { TokenInput } from "@kumi/ui/token-input"
import { Badge } from "@kumi/ui/badge"

const STAGES: string[][] = [
  ["agent-7", "run-204"],
  ["agent-7", "run-204", "relay-9"],
  ["run-204"],
  ["agent-7", "relay-9"],
]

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

export default function TokenInputDemo() {
  const [tokens, setTokens] = React.useState<string[]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setTokens(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <TokenInput label="Run tokens" tokens={tokens} onTokensChange={setTokens} maxTokens={8} />
      <p className="flex flex-wrap items-center gap-1.5 text-xs font-normal text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        Tokens
        {tokens.map((t) => (
          <Badge key={t} variant="secondary" className="font-dotmatrix">{t}</Badge>
        ))}
      </p>
      <TokenInput label="Disabled" defaultTokens={["locked"]} disabled />
    </div>
  )
}
