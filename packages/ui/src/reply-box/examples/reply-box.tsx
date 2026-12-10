import * as React from "react"

import { ReplyBox } from "@kumi/ui/reply-box"

const DRAFTS = ["Confirming the deploy window now.", "Relay restarted - monitoring.", "Will page on-call if it drops again."]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ReplyBoxExample() {
  const [quote, setQuote] = React.useState(true)
  const [draft, setDraft] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const [draftIndex, setDraftIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setDraft(DRAFTS[draftIndex % DRAFTS.length])
    setDraftIndex((current) => current + 1)
  })
  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      {quote ? (
        <ReplyBox
          quotedAuthor="Mara Voss"
          quotedText="The relay dropped twice last night; can we confirm the deploy window before I page the on-call?"
          quotedTime="08:42"
          value={draft}
          onValueChange={setDraft}
          placeholder="Reply to Mara…"
          onQuoteRemove={() => setQuote(false)}
          onCancel={() => setSent((c) => [...c, "cancelled"])}
          onSubmit={(text) => {
            setSent((c) => [...c, text])
            setDraft("")
          }}
        />
      ) : (
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
          Quote removed.{" "}
          <button type="button" className="underline underline-offset-2 outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50" onClick={() => setQuote(true)}>
            Restore quote
          </button>
        </p>
      )}
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Sent replies">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
