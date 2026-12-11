import * as React from "react"

import {
  CommentsPanel,
  type PanelComment,
} from "@kumi/ui/comments-panel"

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

const INITIAL_COMMENTS: PanelComment[] = [
  {
    id: "p1",
    author: "Priya Nair",
    text: "Should the empty state offer a retry, or is silent refresh enough here?",
    time: "10:02",
    kind: "question",
  },
  {
    id: "p2",
    author: "Jonas Berg",
    text: "Tightened the intro copy — cut two sentences and moved the CTA above the fold.",
    time: "10:06",
    kind: "edit",
  },
  {
    id: "p3",
    author: "Maya Chen",
    text: "The chart legend overlaps the axis labels on narrow screens.",
    time: "10:11",
    kind: "comment",
  },
]

const SCRIPT: PanelComment[] = [
  {
    id: "s1",
    author: "Sam Ortiz",
    text: "Has anyone confirmed the export filename with the data team?",
    time: "10:14",
    kind: "question",
  },
  {
    id: "s2",
    author: "Priya Nair",
    text: "Renamed the metric to “Weekly active relays” for clarity.",
    time: "10:19",
    kind: "edit",
  },
  {
    id: "s3",
    author: "Maya Chen",
    text: "Legend overlap fixed at narrow widths — axis labels now truncate cleanly.",
    time: "10:24",
    kind: "comment",
  },
]

export default function CommentsPanelDemo() {
  const [comments, setComments] = React.useState(INITIAL_COMMENTS)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = SCRIPT[stepRef.current % SCRIPT.length]
    stepRef.current += 1
    setComments((current) => [...current.slice(-5), next])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <CommentsPanel
        title="Review — pricing page"
        comments={comments}
        onResolve={(id) => {
          loop.handOver()
          setComments((current) =>
            current.map((comment) =>
              comment.id === id ? { ...comment, resolved: true } : comment,
            ),
          )
        }}
        onSubmit={(text) => {
          loop.handOver()
          setComments((current) => [
            ...current,
            {
              id: `p-${current.length + 1}`,
              author: "You",
              text,
              time: "10:21",
              kind: "comment",
            },
          ])
        }}
      />
    </div>
  )
}
