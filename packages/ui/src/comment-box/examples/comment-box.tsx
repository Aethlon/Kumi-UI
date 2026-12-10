import * as React from "react"

import { CommentBox } from "@kumi/ui/comment-box"

type ThreadComment = { id: number; author: string; text: string }

export default function CommentBoxDemo() {
  const [draft, setDraft] = React.useState("")
  const [comments, setComments] = React.useState<ThreadComment[]>([
    { id: 1, author: "Ada", text: "Token pass looks clean at 390px." },
  ])
  const nextId = React.useRef(2)
  const [editing, setEditing] = React.useState(false)

  function post(text: string) {
    setComments((current) => [
      ...current,
      { id: nextId.current++, author: "You", text },
    ])
    setDraft("")
    setEditing(false)
  }

  function cancel() {
    setDraft("")
    setEditing(false)
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="flex flex-col gap-2 px-1">
        {comments.map((comment) => (
          <div key={comment.id} className="rounded-lg border border-border/35 bg-card px-3 py-2">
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
