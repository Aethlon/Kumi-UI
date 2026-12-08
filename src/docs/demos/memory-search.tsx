import { MemorySearch } from "@/components/ui/memory-search"

export default function MemorySearchDemo() {
  return (
    <MemorySearch
      memories={[
        { id: "1", text: "Operator prefers matte surfaces and teal for live state only.", type: "semantic", source: "PREFERENCES", updated: "2D AGO" },
        { id: "2", text: "RELAY-0420 restarts on Tuesdays at 03:00.", type: "procedural", source: "OPS RUNBOOK", updated: "1W AGO" },
      ]}
    />
  )
}
