import * as React from "react"

import { CommentThreadPro } from "@kumi/ui/comment-thread-pro"

const LOOP_MS = 2600

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export function CommentThreadProExample() {
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const autoClickRef = React.useRef(false)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      const btn = rootRef.current?.querySelector<HTMLButtonElement>(
        'button[aria-label="Reply to Priya Nair"], button[aria-label="Cancel reply to Priya Nair"]',
      )
      if (btn) {
        autoClickRef.current = true
        btn.click()
        autoClickRef.current = false
      }
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  const handOver = () => {
    if (autoClickRef.current) {
      autoClickRef.current = false
      return
    }
    setAuto(false)
  }

  return (
    <div
      ref={rootRef}
      className="grid w-full max-w-md gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={handOver}
    >
      <CommentThreadPro
        currentUserName="Alex Rivera"
        currentUserInitials="AR"
        comments={[
          {
            id: "c1",
            authorName: "Priya Nair",
            body: "The timeout guard landed in the last commit — can you re-check the retry path?",
            timeLabel: "2h ago",
            children: [
              {
                id: "c2",
                authorName: "Sam Ortiz",
                body: "Confirmed: retries now abort after 30s and surface the error to the caller.",
                timeLabel: "1h ago",
              },
            ],
          },
          {
            id: "c3",
            authorName: "Mina Park",
            body: "Deploy preview looks clean on mobile widths too.",
            timeLabel: "34m ago",
          },
        ]}
      />
      <CommentThreadPro title="New thread" comments={[]} />
    </div>
  )
}

export default CommentThreadProExample
