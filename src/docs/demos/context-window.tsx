import { ContextWindow } from "@/components/ui/context-window"

export default function ContextWindowDemo() {
  return (
    <ContextWindow
      total={200000}
      segments={[
        { id: "system", label: "System", tokens: 8000 },
        { id: "files", label: "Files", tokens: 45000 },
        { id: "conversation", label: "Conversation", tokens: 68000 },
        { id: "memory", label: "Memory", tokens: 18000 },
        { id: "tools", label: "Tools", tokens: 36000 },
      ]}
    />
  )
}
