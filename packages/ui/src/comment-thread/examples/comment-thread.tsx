import * as React from "react"

import {
  CommentThread,
  type CommentThreadMessage,
} from "@kumi/ui/comment-thread"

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

const INITIAL_MESSAGES: CommentThreadMessage[] = [
  {
    id: "c1",
    author: "maya.chen",
    createdAt: "09:41",
    text: "The hero headline wraps awkwardly at 375px. Can we shorten the subhead instead of shrinking type?",
    status: "OPEN · NEEDS COPY PASS",
  },
  {
    id: "c2",
    author: "jonas.berg",
    createdAt: "09:44",
    text: "Shortened it in the last commit — now one line on mobile. Left the status open until design signs off.",
    status: "IN REVIEW · DESIGN",
  },
]

const SCRIPT: CommentThreadMessage[] = [
  {
    id: "s1",
    author: "maya.chen",
    createdAt: "09:47",
    text: "Subhead shortened and verified at 390px. Closing the copy pass.",
    status: "OPEN · AWAITING REPLY",
  },
  {
    id: "s2",
    author: "jonas.berg",
    createdAt: "09:49",
    text: "Design signed off on the one-line headline. Marking this thread resolved.",
    status: "IN REVIEW · DESIGN",
  },
]

export default function CommentThreadDemo() {
  const [messages, setMessages] = React.useState(INITIAL_MESSAGES)
  const [dismissed, setDismissed] = React.useState(false)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = SCRIPT[stepRef.current % SCRIPT.length]
    stepRef.current += 1
    setMessages((current) => [...current.slice(-3), next])
  })

  if (dismissed) {
    return (
      <p className="text-sm font-normal text-muted-foreground">
        Comment closed.{" "}
        <button
          type="button"
          onClick={() => setDismissed(false)}
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          Reopen
        </button>
      </p>
    )
  }

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <CommentThread
        title="Hero headline — landing/pricing"
        messages={messages}
        currentUser="maya.chen"
        onClose={() => {
          loop.handOver()
          setDismissed(true)
        }}
        onReply={async (text) => {
          loop.handOver()
          await new Promise((resolve) => setTimeout(resolve, 800))
          setMessages((current) => [
            ...current,
            {
              id: `c-${current.length + 1}`,
              author: "maya.chen",
              createdAt: "09:47",
              text,
              status: "OPEN · AWAITING REPLY",
            },
          ])
        }}
      />
    </div>
  )
}
