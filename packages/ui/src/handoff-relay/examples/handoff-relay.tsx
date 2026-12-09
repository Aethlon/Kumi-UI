import { HandoffRelay } from "@kumi/ui/handoff-relay"

export default function HandoffRelayDemo() {
  return (
    <HandoffRelay
      hops={[
        { id: "h1", agent: "Triage", role: "Intake", log: "Classified ticket SEV-2 and pulled trace", duration: "0.4s" },
        { id: "h2", agent: "Scout", role: "Lookup", log: "Isolated retry spike to checkout/retry.ts", duration: "1.8s" },
        { id: "h3", agent: "Patcher", role: "Edit", log: "Added jittered exponential backoff cap", duration: "2.3s" },
        { id: "h4", agent: "Verifier", role: "QA", log: "Verified 42/42 regression specs", duration: "1.5s" },
      ]}
    />
  )
}
