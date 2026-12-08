import { ThreadList } from "@/components/ui/thread-list"

export default function ThreadListDemo() {
  return (
    <div className="w-full max-w-lg">
      <ThreadList
        threads={[
          {
            id: "launch-window",
            author: "Maya Chen",
            text: "Ship the 0.2.0 build tonight so the registry sync lands before the morning standup.",
            time: "09:41",
            replies: [
              {
                author: "Jonas Berg",
                text: "Build is green — typecheck and lint passed on the last commit.",
                time: "09:44",
              },
              {
                author: "Priya Nair",
                text: "I'll hold the release notes until the changelog is merged.",
                time: "09:47",
              },
            ],
          },
          {
            id: "token-scale",
            author: "Priya Nair",
            text: "Raising the root font-size to 112.5% now scales the whole showcase cleanly — no px sizes left.",
            time: "10:03",
            replies: [
              {
                author: "Maya Chen",
                text: "Confirmed on the stage previews. Density feels right at that scale.",
                time: "10:06",
              },
            ],
          },
          {
            id: "new-hire",
            author: "Jonas Berg",
            text: "Sam starts Monday. Pairing schedule is in the team doc if anyone wants a slot.",
            time: "10:18",
          },
        ]}
      />
    </div>
  )
}
