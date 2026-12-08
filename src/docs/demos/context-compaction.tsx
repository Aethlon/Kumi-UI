import { ContextCompaction } from "@/components/ui/context-compaction"

export default function ContextCompactionDemo() {
  return (
    <ContextCompaction
      limit={200000}
      compactableLabels={["Conversation", "Older turns"]}
      segments={[
        { label: "System", tokens: 8000 },
        { label: "Files", tokens: 36000 },
        { label: "Conversation", tokens: 68000 },
        { label: "Older turns", tokens: 34000 },
        { label: "Memory", tokens: 18000 },
        { label: "Tools", tokens: 36000 },
      ]}
    />
  )
}
