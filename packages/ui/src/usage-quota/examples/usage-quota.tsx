import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { UsageQuota } from "@kumi/ui/usage-quota"

/* Living example: cycles token consumption (and therefore the meter fill,
   tone and peak badge) every 2.6s, pauses on hover/focus, hands over on
   interaction, and parks under prefers-reduced-motion. */
const TOKEN_STEPS = [620_000, 1_240_000, 1_760_000, 2_040_000]

function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const advanceRef = useRef(advance)

  useEffect(() => {
    advanceRef.current = advance
  })

  useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    handOver: () => setHandedOver(true),
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

export function UsageQuotaExample() {
  const [tokensUsed, setTokensUsed] = useState(TOKEN_STEPS[1])
  const loop = useLivingLoop(() => {
    setTokensUsed((value) => TOKEN_STEPS.find((step) => step > value) ?? TOKEN_STEPS[0])
  })

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.bind}>
      <UsageQuota
        quotas={[
          { id: "tokens", label: "Tokens", used: tokensUsed, limit: 2_000_000, unit: "tok", resetLabel: "Resets 1 Jul" },
          { id: "requests", label: "Requests", used: 3420, limit: 5000, unit: "req", resetLabel: "Resets 1 Jul" },
        ]}
      />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="min-h-11 sm:min-h-7"
          onClick={() => setTokensUsed((value) => Math.min(2_200_000, value + 120_000))}
        >
          Consume 120K tokens
        </Button>
      </div>
    </div>
  )
}

export default UsageQuotaExample
