import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ConversationHeader } from "@/components/ui/conversation-header"

export default function ConversationHeaderDemo() {
  return (
    <div className="w-full max-w-lg rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <ConversationHeader
        title="Refactor settings page"
        subtitle="Agent · Orchestrator"
        onBack={() => undefined}
        badge={<Badge className="bg-brand/10 font-dotmatrix text-brand">RUNNING</Badge>}
        actions={<Button variant="ghost" size="sm">Share</Button>}
      />
    </div>
  )
}
