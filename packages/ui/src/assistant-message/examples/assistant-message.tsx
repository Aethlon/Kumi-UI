import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AssistantMessage } from "@kumi/ui/assistant-message"

export default function AssistantMessageExample() {
  const [streaming, setStreaming] = React.useState(true)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <AssistantMessage
        time="08:41"
        streaming={streaming}
        meta={streaming ? "scoring relevance" : "1.2s · 3 sources"}
      >
        Vector search returned 128 chunks. I scored relevance, kept the top 10
        and pushed them to the console.
      </AssistantMessage>
      <div className="px-1">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-pressed={streaming}
          onClick={() => setStreaming((value) => !value)}
        >
          {streaming ? "Stop streaming" : "Resume streaming"}
        </Button>
      </div>
    </div>
  )
}
