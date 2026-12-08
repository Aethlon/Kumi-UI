import { CitedAnswer } from "@/components/ui/cited-answer"

export default function CitedAnswerDemo() {
  return (
    <CitedAnswer
      text="Relays send a heartbeat every 30 seconds, and two consecutive misses mark a relay offline[1]. The dashboard flags stale connections from the last-seen timestamp stored per relay[2], while retries use exponential backoff capped at five attempts[3]."
      sources={[
        {
          title: "Relay telemetry handbook",
          host: "docs.kumi.example",
          snippet:
            "Heartbeats arrive every 30 seconds; two misses mark a relay offline and raise a fleet alert for on-call.",
          url: "https://example.com/telemetry",
        },
        {
          title: "Fleet connection guide",
          host: "docs.kumi.example",
          snippet:
            "Last-seen timestamps are recorded per relay at ingest time, so the dashboard can flag stale connections without polling the fleet.",
          url: "https://example.com/fleet-connections",
        },
        {
          title: "Retry policy reference",
          host: "handbook.example.com",
          snippet:
            "Reconnect attempts back off exponentially — 1s, 2s, 4s, 8s, 16s — and stop after five attempts before surfacing an error to the operator.",
          url: "https://example.com/retry-policy",
        },
      ]}
    />
  )
}
