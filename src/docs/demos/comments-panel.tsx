import * as React from "react"

import {
  CommentsPanel,
  type PanelComment,
} from "@/components/ui/comments-panel"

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
  {
    id: "p4",
    author: "Sam Ortiz",
    text: "Has anyone confirmed the export filename with the data team?",
    time: "10:14",
    kind: "question",
  },
  {
    id: "p5",
    author: "Priya Nair",
    text: "Renamed the metric to “Weekly active relays” for clarity.",
    time: "10:19",
    kind: "edit",
  },
]

export default function CommentsPanelDemo() {
  const [comments, setComments] = React.useState(INITIAL_COMMENTS)

  return (
    <CommentsPanel
      title="Review — pricing page"
      comments={comments}
      onResolve={(id) =>
        setComments((current) =>
          current.map((comment) =>
            comment.id === id ? { ...comment, resolved: true } : comment,
          ),
        )
      }
      onSubmit={(text) =>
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
      }
    />
  )
}
