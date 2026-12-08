import { ConversationList } from "@/components/ui/conversation-list"

export default function ConversationListDemo() {
  return (
    <div className="w-full max-w-sm">
      <ConversationList
        defaultActiveId="runs"
        conversations={[
          { id: "runs", title: "Refactor settings page", preview: "Type checking passed", time: "08:41", unread: 2 },
          { id: "telemetry", title: "Relay telemetry audit", preview: "RELAY-B77C missed heartbeats", time: "07:12" },
          { id: "brief", title: "Operator brief draft", preview: "Waiting for approval", time: "YDAY" },
        ]}
      />
    </div>
  )
}
