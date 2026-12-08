import { HandoffCard } from "@/components/ui/handoff-card"

export default function HandoffCardDemo() {
  return (
    <div className="grid gap-4">
      <HandoffCard
        from="Explorer"
        to="Builder"
        task="Implement the settings consolidation from the mapped file list — start with the shared token store."
      />
      <HandoffCard
        from="Builder"
        to="Reviewer"
        task="Verify the patch against the quality gate and flag any token or type regressions."
        status="accepted"
      />
    </div>
  )
}
