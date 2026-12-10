import { ReviewThreads } from "@kumi/ui/review-threads"

export function ReviewThreadsExample() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <ReviewThreads
        threads={[
          {
            id: "t1",
            authorName: "Priya Nair",
            file: "src/cart.ts",
            line: 142,
            body: "This retry has no timeout; a hung request would block checkout indefinitely.",
            resolved: false,
            repliesCount: 3,
          },
          {
            id: "t2",
            authorName: "Sam Ortiz",
            file: "src/api/client.ts",
            line: 58,
            body: "Nice — extracting the header builder keeps this much clearer.",
            resolved: true,
            repliesCount: 1,
          },
          {
            id: "t3",
            authorName: "Mina Park",
            body: "Should this default live in config instead of a constant?",
            resolved: false,
            repliesCount: 0,
          },
        ]}
      />
      <ReviewThreads title="Empty review" threads={[]} />
    </div>
  )
}

export default ReviewThreadsExample
