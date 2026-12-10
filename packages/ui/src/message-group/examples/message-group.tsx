import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MessageGroup } from "@kumi/ui/message-group"
import { AssistantMessage } from "@kumi/ui/assistant-message"
import { UserMessage } from "@kumi/ui/user-message"

export default function MessageGroupExample() {
  const [divided, setDivided] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <MessageGroup
        label={divided ? "Today" : "Assistant"}
        time={divided ? undefined : "08:41"}
        initials={divided ? undefined : "AM"}
        divider={divided}
      >
        <AssistantMessage>Indexed the telemetry handbook.</AssistantMessage>
        <AssistantMessage>Ask me anything about relay heartbeats.</AssistantMessage>
      </MessageGroup>
      <MessageGroup label="You" time="08:42" initials="YO">
        <UserMessage>Ship the top 10 to the console.</UserMessage>
      </MessageGroup>
      <div className="px-1">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-pressed={divided}
          onClick={() => setDivided((value) => !value)}
        >
          {divided ? "Sender header" : "Divider header"}
        </Button>
      </div>
    </div>
  )
}
