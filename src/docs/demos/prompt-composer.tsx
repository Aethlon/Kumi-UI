import { AgentModeSelector } from "@/components/ui/agent-mode-selector"
import { AttachmentTray } from "@/components/ui/attachment-tray"
import { PromptComposer } from "@/components/ui/prompt-composer"

export default function PromptComposerDemo() {
  return (
    <div className="grid max-w-lg gap-3">
      <PromptComposer
        placeholder="Make this interface more minimal using our design system."
        attachments={<AttachmentTray attachments={[{ id: "1", name: "reference.png" }]} />}
        leftActions={<AgentModeSelector />}
        footer="ENTER TO SEND · SHIFT+ENTER FOR NEW LINE"
      />
      <PromptComposer placeholder="Describe the task…" streaming onStop={() => undefined} />
    </div>
  )
}
