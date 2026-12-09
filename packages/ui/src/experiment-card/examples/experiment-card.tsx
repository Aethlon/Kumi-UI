import { ExperimentCard } from "@kumi/ui/experiment-card"

export default function ExperimentCardDemo() {
  return (
    <ExperimentCard
      variants={[
        { id: "ctrl", name: "Control prompt", rate: "91.4%", points: [88, 90, 89, 91, 91] },
        { id: "treat", name: "Variant B · CoT guard", rate: "96.8%", points: [92, 94, 95, 96, 97] },
      ]}
    />
  )
}
