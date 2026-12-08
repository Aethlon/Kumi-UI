import { CommitTrail } from "@/components/ui/commit-trail"

export default function CommitTrailDemo() {
  return (
    <CommitTrail
      commits={[
        {
          hash: "a013f42",
          message: "Add inline diff review for prose suggestions",
          author: "jenit",
          time: "2h ago",
          tag: "feat",
          additions: 143,
          deletions: 37,
        },
        {
          hash: "9c2bd18",
          message: "Fix strike-through color on rejected deletions",
          author: "marisol",
          time: "5h ago",
          tag: "fix",
          additions: 6,
          deletions: 4,
        },
        {
          hash: "41de907",
          message: "Bump token scale and refresh catalog",
          author: "jenit",
          time: "Yesterday",
          tag: "chore",
          additions: 21,
          deletions: 21,
        },
        {
          hash: "7b8a1d3",
          message: "Seed diff timeline and commit trail primitives",
          author: "theo",
          time: "2d ago",
          additions: 312,
          deletions: 58,
        },
      ]}
    />
  )
}
