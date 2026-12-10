import { AssistantMessage } from "@kumi/ui/assistant-message"
import { ChatThread } from "@kumi/ui/chat-thread"
import { UserMessage } from "@kumi/ui/user-message"

export default function ChatThreadExample() {
  return (
    <div className="w-full min-w-0 max-w-md">
      <ChatThread
        replyCount={2}
        replies={
          <>
            <AssistantMessage time="08:43">Top hit is relay-heartbeat.md.</AssistantMessage>
            <UserMessage time="08:44" status="read">
              Pin that one please.
            </UserMessage>
          </>
        }
      >
        <UserMessage time="08:42" status="read">
          Which doc covers relay heartbeats?
        </UserMessage>
      </ChatThread>
    </div>
  )
}
