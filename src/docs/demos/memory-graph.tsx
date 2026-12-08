import { MemoryGraph } from "@/components/ui/memory-graph"

export default function MemoryGraphDemo() {
  return (
    <MemoryGraph
      agentLabel="Atlas"
      memories={[
        { label: "Matte surfaces", kind: "semantic", source: "settings", time: "2D AGO" },
        { label: "Deploys Fridays", kind: "procedural", source: "chat · #ops", time: "3D AGO" },
        { label: "CI failed on run", kind: "episodic", source: "run #2048", time: "1H AGO" },
        { label: "Repo layout", kind: "semantic", source: "index", time: "5H AGO" },
        { label: "Short answers", kind: "semantic", source: "feedback", time: "1D AGO" },
      ]}
      tools={[
        { label: "File read", memory: "Repo layout", source: "workspace", time: "12M AGO" },
        { label: "Search", memory: "Repo layout", source: "workspace", time: "12M AGO" },
        { label: "Terminal", memory: "CI failed on run", source: "sandbox", time: "1H AGO" },
        { label: "Web fetch", memory: "Matte surfaces", source: "design docs", time: "2D AGO" },
      ]}
    />
  )
}
