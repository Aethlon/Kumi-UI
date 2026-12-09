import { AgentHandoff } from "@kumi/ui/agent-handoff"

export default function AgentHandoffDemo() {
  return (
    <AgentHandoff
      handoffs={[
        {
          from: "Planner",
          to: "Researcher",
          summary: "Passed checkout latency spike reproducer and target logs.",
          tokens: "4.2K TOK",
          kept: ["trace-id:#A013F", "retry.ts:L42", "slo-budget"],
          dropped: ["raw-env-dump", "idle-threads"],
        },
        {
          from: "Researcher",
          to: "Patcher",
          summary: "Sent confirmed backoff bug & regression test spec.",
          tokens: "2.8K TOK",
          kept: ["root-cause", "backoff-cap:5s", "unit-spec"],
          dropped: ["eu-west-archive"],
        },
      ]}
    />
  )
}
