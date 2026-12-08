import { AgentTrail } from "@/components/ui/agent-trail"

export default function AgentTrailDemo() {
  return (
    <AgentTrail
      title="Run #A013F"
      steps={[
        { label: "Run compiled — playbook PB-09", status: "done", time: "08:41:32" },
        { label: "Researcher retrieved relay contracts", status: "done", time: "08:42:05" },
        {
          label: "Coder applying the heartbeat patch",
          status: "running",
          substeps: [
            { label: "Read relay.ts", status: "done" },
            { label: "Drafted edit — 3 files", status: "done" },
            { label: "Running bun test", status: "running" },
            { label: "Typecheck", status: "pending" },
          ],
        },
        { label: "Apply patch to main branch", status: "approval" },
        { label: "Reviewer checks the diff", status: "pending" },
        { label: "Run summary posted", status: "pending" },
      ]}
    />
  )
}
