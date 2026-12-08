import { useState } from "react"

import { PromptLibrary } from "@/components/ui/prompt-library"

export default function PromptLibraryDemo() {
  const [used, setUsed] = useState("")

  return (
    <div className="grid w-full max-w-2xl gap-3">
      <PromptLibrary
        onUse={(text) => setUsed(text)}
        templates={[
          {
            id: "summarize",
            title: "Summarize",
            template:
              "Summarize {{topic}} for {{audience}} in a {{tone}} tone.",
          },
          {
            id: "draft-email",
            title: "Draft email",
            template:
              "Write a {{kind}} email to {{recipient}} about {{topic}}, keeping it under {{length}} words.",
          },
          {
            id: "review-code",
            title: "Review code",
            template:
              "Review this {{language}} snippet and flag risks in {{focus}}.",
          },
        ]}
      />
      {used ? (
        <p className="font-dotmatrix text-xs break-words text-muted-foreground">
          USED: {used}
        </p>
      ) : null}
    </div>
  )
}
