import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Bubble, BubbleContent, BubbleGroup } from "@kumi/ui/bubble"
import { Conversation } from "@kumi/ui/conversation"
import { ConversationHeader } from "@kumi/ui/conversation-header"
import { PromptComposer } from "@kumi/ui/prompt-composer"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

interface DemoBubble {
  id: string
  align: "start" | "end"
  text: string
}

const INITIAL: DemoBubble[] = [
  { id: "b1", align: "start", text: "Refactor the settings page using existing tokens." },
  { id: "b2", align: "end", text: "Done — panels consolidated into one shell." },
]

const SCRIPT: DemoBubble[] = [
  { id: "s1", align: "start", text: "Now check the narrow layout at 390px." },
  { id: "s2", align: "end", text: "Verified — nothing overflows and targets stay 44px." },
  { id: "s3", align: "start", text: "Ship it. I will review the diff next." },
]

export default function ConversationDemo() {
  const [bubbles, setBubbles] = React.useState(INITIAL)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = SCRIPT[stepRef.current % SCRIPT.length]
    stepRef.current += 1
    setBubbles((current) => [...current.slice(-3), next])
  })

  return (
    <div {...loop.loopProps} className="h-80 w-full max-w-lg overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <Conversation
        header={
          <ConversationHeader
            title="Agent session"
            subtitle="DeepSeek · 12 messages"
            badge={<Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>}
          />
        }
        composer={<PromptComposer placeholder="Reply to the agent…" />}
      >
        <BubbleGroup>
          {bubbles.map((bubble) => (
            <Bubble key={bubble.id} align={bubble.align}>
              <BubbleContent>{bubble.text}</BubbleContent>
            </Bubble>
          ))}
        </BubbleGroup>
      </Conversation>
    </div>
  )
}
