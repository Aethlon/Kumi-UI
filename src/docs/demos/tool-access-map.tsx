import { ToolAccessMap } from "@/components/ui/tool-access-map"

export default function ToolAccessMapDemo() {
  return (
    <ToolAccessMap
      agent={{ name: "Atlas", role: "Research agent" }}
      tools={[
        { name: "Search", state: "active", lastCall: "search · 12s ago" },
        { name: "File read", state: "used", lastCall: "read_file · src/index.css" },
        { name: "Terminal", state: "used", lastCall: "run · bun run typecheck" },
        { name: "Web fetch", state: "idle", lastCall: "fetch · 2d ago" },
        { name: "Deploy", state: "failed", lastCall: "deploy · main @ 09:41" },
        { name: "Memory", state: "idle" },
      ]}
    />
  )
}
