import * as React from "react"

import {
  CommentThread,
  type CommentThreadMessage,
} from "@/components/ui/comment-thread"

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

export default function CommentThreadDemo() {
  const [messages, setMessages] = React.useState(INITIAL_MESSAGES)
  const [dismissed, setDismissed] = React.useState(false)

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
    <CommentThread
      title="Hero headline — landing/pricing"
      messages={messages}
      currentUser="maya.chen"
      onClose={() => setDismissed(true)}
      onReply={async (text) => {
        await new Promise((resolve) => setTimeout(resolve, 1400))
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
  )
}
