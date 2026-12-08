import { ReactionBar } from "@/components/ui/reaction-bar"

export default function ReactionBarDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="text-sm font-normal text-foreground">
        The new release is live — changelog, registry and docs are all in sync.
      </p>
      <ReactionBar
        defaultReactions={[
          { emoji: "\u2665", count: 8, active: true },
          { emoji: "\uD83D\uDC4D", count: 12 },
          { emoji: "\uD83C\uDF89", count: 3 },
        ]}
      />
    </div>
  )
}
