import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Conversation } from "@/components/ui/conversation"
import { ConversationHeader } from "@/components/ui/conversation-header"
import { PromptComposer } from "@/components/ui/prompt-composer"
import { Badge } from "@/components/ui/badge"

export default function ConversationDemo() {
  return (
    <div className="h-80 w-full max-w-lg overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <Conversation
        header={
          <ConversationHeader
            title="Agent session"
            subtitle="DeepSeek · 12 messages"
            badge={<Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>}
          />
        }
        composer={<PromptComposer placeholder="Reply to the agent…" />}
      >
        <BubbleGroup>
          <Bubble align="start"><BubbleContent>Refactor the settings page using existing tokens.</BubbleContent></Bubble>
          <Bubble align="end"><BubbleContent>Done — panels consolidated into one shell.</BubbleContent></Bubble>
        </BubbleGroup>
      </Conversation>
    </div>
  )
}
