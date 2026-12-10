import { CommentThreadPro } from "@kumi/ui/comment-thread-pro"

export function CommentThreadProExample() {
  return (
    <div className="grid w-full max-w-md gap-4">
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
