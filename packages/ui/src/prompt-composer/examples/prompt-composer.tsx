import { AgentModeSelector } from "@kumi/ui/agent-mode-selector"
import { AttachmentTray } from "@kumi/ui/attachment-tray"
import { PromptComposer } from "@kumi/ui/prompt-composer"
import { useDemoValues } from "@kumi/ui/playground"

type PromptComposerValues = { streaming: boolean }

export default function PromptComposerDemo() {
  const v = useDemoValues<PromptComposerValues>("prompt-composer")

  return (
    <div className="w-full max-w-lg">
      <PromptComposer
        placeholder="Make this interface more minimal using our design system."
        attachments={
          <AttachmentTray attachments={[{ id: "1", name: "reference.png" }]} />
        }
        leftActions={<AgentModeSelector />}
        footer="ENTER TO SEND · SHIFT+ENTER FOR NEW LINE"
        streaming={v.streaming}
        onStop={() => undefined}
      />
    </div>
  )
}
