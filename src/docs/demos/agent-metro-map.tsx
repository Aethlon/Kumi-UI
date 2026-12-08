import { AgentMetroMap } from "@/components/ui/agent-metro-map"

export default function AgentMetroMapDemo() {
  return (
    <AgentMetroMap
      lines={[
        {
          agent: "Atlas",
          stations: [
            { label: "Kickoff", time: "00:00" },
            { label: "Plan", time: "00:04" },
            { label: "Search", time: "00:09" },
            { label: "Review", time: "00:16" },
            { label: "Ship", time: "00:21" },
          ],
        },
        {
          agent: "Scout",
          color: "var(--rx-sky)",
          stations: [
            { label: "Kickoff", time: "00:01" },
            { label: "Read repo", time: "00:06" },
            { label: "Plan", time: "00:11" },
            { label: "Summarise", time: "00:15" },
          ],
        },
        {
          agent: "Relay",
          color: "var(--rx-violet)",
          stations: [
            { label: "Search", time: "00:03" },
            { label: "Edit", time: "00:08" },
            { label: "Test", time: "00:13" },
            { label: "Review", time: "00:18" },
            { label: "Ship", time: "00:22" },
          ],
        },
      ]}
    />
  )
}
