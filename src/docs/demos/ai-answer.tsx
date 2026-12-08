import { AiAnswer } from "@/components/ui/ai-answer"

export default function AiAnswerDemo() {
  return (
    <div className="grid gap-10">
      <AiAnswer
        text="Heartbeats arrive every 30 seconds, and two consecutive misses mark a relay offline. Last-seen timestamps are stored per relay so the dashboard can flag stale connections without polling the fleet."
        reasoningSteps={[
          { label: "Checked the relay telemetry handbook", duration: "0.9s" },
          { label: "Cross-checked the heartbeat interval", duration: "0.6s" },
          { label: "Summarized the offline threshold", duration: "1.1s" },
        ]}
        reasoningDuration="2.6s"
        sources={[
          {
            title: "Relay telemetry handbook",
            url: "https://example.com/telemetry",
            snippet: "Heartbeats arrive every 30 seconds; two misses mark a relay offline.",
          },
          {
            title: "Fleet connection guide",
            url: "https://example.com/fleet-connections",
            snippet: "Last-seen timestamps are recorded per relay at ingest time.",
          },
        ]}
        onRegenerate={() => undefined}
      />
      <AiAnswer
        streaming
        text="Streaming answers reveal token by token with a live cursor, so long replies feel immediate instead of arriving all at once."
      />
    </div>
  )
}
