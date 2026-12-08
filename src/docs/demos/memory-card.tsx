import { MemoryCard } from "@/components/ui/memory-card"

export default function MemoryCardDemo() {
  return (
    <div className="grid gap-3">
      <MemoryCard
        text="Operator prefers matte surfaces and teal for live state only."
        type="semantic"
        source="settings · preferences"
        updated="2D AGO"
        onEdit={() => undefined}
        onForget={() => undefined}
      />
      <MemoryCard
        text="Last run consolidated the settings panels into one shell."
        type="episodic"
        source="run #2048"
        updated="1H AGO"
      />
    </div>
  )
}
