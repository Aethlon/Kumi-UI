import { useState } from "react"

import { PromptComposer } from "@/components/ui/prompt-composer"
import { VoiceInput } from "@/components/ui/voice-input"

export default function VoiceInputDemo() {
  const [text, setText] = useState("")

  return (
    <div className="w-full max-w-lg">
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Dictate a prompt, or type…"
        leftActions={<VoiceInput onTranscript={setText} />}
      />
      <p className="mt-2 px-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
        {text ? `TRANSCRIPT ${text.length} CHARS` : "NO TRANSCRIPT YET"}
      </p>
    </div>
  )
}
