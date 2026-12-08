import { DecisionTree } from "@/components/ui/decision-tree"

export default function DecisionTreeDemo() {
  return (
    <DecisionTree
      root={{ label: "Checkout conversion dropped 4% this week — how should the agent respond?" }}
      branches={[
        {
          label: "Rollback the new checkout",
          consequence: "Restores the previous flow in minutes; loses the experiment data collected so far.",
          risk: "low",
          chosen: true,
        },
        {
          label: "Ship a patched variant",
          consequence: "Keeps the new flow with a fix for the payment step; needs a staged rollout.",
          risk: "medium",
        },
        {
          label: "Disable checkout entirely",
          consequence: "Stops revenue while the team investigates; safest for data integrity, worst for sales.",
          risk: "high",
        },
      ]}
    />
  )
}
