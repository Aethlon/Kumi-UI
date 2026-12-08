import { NotificationCenter } from "@/components/ui/notification-center"

export default function NotificationCenterDemo() {
  return (
    <NotificationCenter
      notifications={[
        { id: "1", title: "Deploy complete", body: "AETHLON-02 / REV 2.4.0 is live.", time: "08:41", unread: true },
        { id: "2", title: "Relay offline", body: "RELAY-B77C missed two heartbeats.", time: "08:12", unread: true },
        { id: "3", title: "Run approved", body: "Vector search approved by operator." },
      ]}
    />
  )
}
