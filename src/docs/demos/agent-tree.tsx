import { AgentTree } from "@/components/ui/agent-tree"

export default function AgentTreeDemo() {
  return (
    <AgentTree
      nodes={[
        {
          id: "orchestrator",
          name: "Orchestrator",
          role: "Plans and delegates the run",
          status: "running",
          cost: "$0.18",
          children: [
            {
              id: "explorer",
              name: "Explorer",
              role: "Repository analysis",
              status: "complete",
              cost: "$0.07",
              children: [
                { id: "search", name: "Search", role: "Finds affected files", status: "complete", cost: "$0.02" },
                { id: "reader", name: "Reader", role: "Summarises contracts", status: "complete", cost: "$0.03" },
              ],
            },
            {
              id: "builder",
              name: "Builder",
              role: "Implementation",
              status: "running",
              cost: "$0.31",
              children: [
                { id: "editor", name: "Editor", role: "Writes the patch", status: "running", cost: "$0.12" },
              ],
            },
            { id: "reviewer", name: "Reviewer", role: "Checks the diff", status: "idle", cost: "$0.00" },
          ],
        },
      ]}
    />
  )
}
