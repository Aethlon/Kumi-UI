import * as React from "react"

import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@kumi/ui/bubble"

const SEQUENCE = [
  { id: 1, variant: "secondary" as const, align: "start" as const, text: "Relay 0420 is online." },
  { id: 2, variant: "default" as const, align: "end" as const, text: "Mirror it to the archive." },
  { id: 3, variant: "muted" as const, align: "start" as const, text: "Queued for the next run." },
  { id: 4, variant: "outline" as const, align: "start" as const, text: "Awaiting operator approval." },
]

export default function BubbleDemo() {
  const [shown, setShown] = React.useState(1)
  const [reacted, setReacted] = React.useState(false)

  React.useEffect(() => {
    if (shown >= SEQUENCE.length) return
    const timer = window.setTimeout(
      () => setShown((value) => Math.min(SEQUENCE.length, value + 1)),
      1100
    )
    return () => window.clearTimeout(timer)
  }, [shown])

  React.useEffect(() => {
    if (shown < SEQUENCE.length) return
    const reactTimer = window.setTimeout(() => setReacted(true), 700)
    const loopTimer = window.setTimeout(() => {
      setReacted(false)
      setShown(1)
    }, 3400)
    return () => {
      window.clearTimeout(reactTimer)
      window.clearTimeout(loopTimer)
    }
  }, [shown])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <BubbleGroup className="max-w-full">
        {SEQUENCE.slice(0, shown).map((item) => (
          <Bubble
            key={item.id}
            variant={item.variant}
            align={item.align}
            className="max-w-[85%]"
          >
            <BubbleContent>{item.text}</BubbleContent>
            {item.id === 4 && reacted ? (
              <BubbleReactions className="gap-0.5">
                <button
                  type="button"
                  aria-label="Remove check reaction"
                  aria-pressed
                  onClick={() => setReacted(false)}
                  className="inline-flex items-center gap-1 rounded-full px-1.5 text-xs text-brand"
                >
                  <span aria-hidden>✓</span>
                  <span className="font-dotmatrix text-[0.65rem]">1</span>
                </button>
              </BubbleReactions>
            ) : null}
          </Bubble>
        ))}
      </BubbleGroup>
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {shown}/4 bubbles
        </span>
      </div>
    </div>
  )
}
