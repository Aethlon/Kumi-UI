import { ApprovalGates } from "@kumi/ui/approval-gates"

export default function ApprovalGatesDemo() {
  return (
    <ApprovalGates
      gates={[
        {
          id: "g1",
          tool: "pg.migrate",
          action: "Apply index CONCURRENTLY on spans(trace_id)",
          args: '{ "table": "spans", "concurrent": true, "timeoutMs": 30000 }',
          risk: "high",
        },
        {
          id: "g2",
          tool: "deploy.canary",
          action: "Shift 10% eu-west traffic to build #420",
          args: '{ "region": "eu-west", "weight": 0.1 }',
          risk: "medium",
        },
      ]}
    />
  )
}
