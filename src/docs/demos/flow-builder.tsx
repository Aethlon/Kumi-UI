import { FlowBuilder } from "@/components/ui/flow-builder"

export default function FlowBuilderDemo() {
  return (
    <FlowBuilder
      title="New lead automation"
      defaultSteps={[
        { id: "trigger-form", label: "When a signup form is submitted", kind: "trigger" },
        { id: "action-crm", label: "Create contact in CRM", kind: "action" },
        { id: "condition-domain", label: "Work email domain", kind: "condition" },
        { id: "action-welcome", label: "Send the welcome sequence", kind: "action" },
      ]}
    />
  )
}
