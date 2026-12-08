import { ContextMap } from "@/components/ui/context-map"

export default function ContextMapDemo() {
  return (
    <ContextMap
      limit={180000}
      tiles={[
        { label: "Conversation", tokens: 52000, pct: 40 },
        { label: "System prompt", tokens: 12000, pct: 9 },
        { label: "Files", tokens: 34000, pct: 26 },
        { label: "Tool results", tokens: 18000, pct: 14 },
        { label: "Memory", tokens: 14000, pct: 11 },
      ]}
    />
  )
}
