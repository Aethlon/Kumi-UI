import { DecisionTable } from "@/components/ui/decision-table"

export default function DecisionTableDemo() {
  return (
    <DecisionTable
      matchedIndex={2}
      inputs={[{ name: "Plan" }, { name: "Runs / mo" }, { name: "Seats" }]}
      rules={[
        { values: ["starter", "< 100", "1–3"], output: "Shared pool, standard queue" },
        { values: ["growth", "100–1k", "4–20"], output: "Priority queue, 99.9% uptime" },
        { values: ["growth", "> 1k", "21+"], output: "Dedicated runners, review call" },
        { values: ["enterprise", "any", "any"], output: "Custom limits, SSO, audit log" },
      ]}
    />
  )
}
