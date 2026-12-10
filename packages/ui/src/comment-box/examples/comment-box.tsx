import * as React from "react"

import { CommentBox } from "@kumi/ui/comment-box"

type ThreadComment = { id: number; author: string; text: string }

const DRAFTS = [
  "Nice — the 390px pass looks clean.",
  "One concern: the tray overlaps the footer on small screens. Can we add safe-area padding before shipping?",
  `Long draft, close to the limit: ${"detail ".repeat(70)}`,
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function CommentBoxDemo() {
  const [draft, setDraft] = React.useState(DRAFTS[0] as string)
  const [comments, setComments] = React.useState<ThreadComment[]>([
    { id: 1, author: "Ada", text: "Token pass looks clean at 390px." },
  ])
  const nextId = React.useRef(2)
  const [editing, setEditing] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setDraft((current) => DRAFTS[(DRAFTS.indexOf(current) + 1) % DRAFTS.length] as string)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  function post(text: string) {
    setComments((current) => [...current, { id: nextId.current++, author: "You", text }])
    setDraft("")
    setEditing(false)
  }

  function cancel() {
    setDraft("")
    setEditing(false)
  }

  return (
    <div
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="flex flex-col gap-2 px-1">
        {comments.map((comment) => (
          <div key={comment.id} className="s02-pop-in rounded-lg border border-border/35 bg-card px-3 py-2">
            <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              {comment.author}
            </p>
            <p className="text-sm font-normal text-foreground">{comment.text}</p>
          </div>
        ))}
      </div>
      {editing || comments.length > 0 ? (
        <CommentBox
          value={draft}
          onValueChange={(next) => {
            setStopped(true)
            setDraft(next)
            setEditing(true)
          }}
          onSubmit={post}
          onCancel={cancel}
          maxLength={500}
          submitLabel="Post comment"
        />
      ) : null}
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {draft.trim() ? "ctrl+enter posts · cancel clears" : "empty draft · post is disabled"}
      </p>
    </div>
  )
}
