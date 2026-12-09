import { DecisionInbox } from "@kumi/ui/decision-inbox"

export default function DecisionInboxDemo() {
  return (
    <DecisionInbox
      items={[
        { id: "d1", prompt: "Roll out backoff patch to us-east-1 tonight?", optionA: "Wait for morning", optionB: "Deploy canary" },
        { id: "d2", prompt: "Keep 30d span archive in cold storage?", optionA: "Purge older", optionB: "Archive cold" },
      ]}
    />
  )
}
