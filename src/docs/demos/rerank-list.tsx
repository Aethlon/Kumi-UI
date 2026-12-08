import { RerankList } from "@/components/ui/rerank-list"

export default function RerankListDemo() {
  return (
    <RerankList
      cutoff={3}
      items={[
        {
          id: "chunk-relay-heartbeat",
          similarity: 0.91,
          relevance: 0.62,
          text: "Relays send a heartbeat every 30 seconds while they are reachable on the local network.",
        },
        {
          id: "chunk-relay-offline",
          similarity: 0.44,
          relevance: 0.96,
          text: "Two consecutive missed heartbeats mark a relay offline and page the operator on call.",
        },
        {
          id: "chunk-relay-reconnect",
          similarity: 0.78,
          relevance: 0.88,
          text: "On reconnect the relay replays its last known state before accepting new commands.",
        },
        {
          id: "chunk-relay-logs",
          similarity: 0.83,
          relevance: 0.41,
          text: "Relay logs are retained for seven days and rotated compaction keeps the newest entries.",
        },
        {
          id: "chunk-relay-alerts",
          similarity: 0.52,
          relevance: 0.74,
          text: "A relay that flaps three times in an hour opens an incident instead of a single alert.",
        },
        {
          id: "chunk-relay-firmware",
          similarity: 0.66,
          relevance: 0.58,
          text: "Firmware updates roll out ring by ring, pausing automatically when a relay misses a heartbeat.",
        },
      ]}
    />
  )
}
