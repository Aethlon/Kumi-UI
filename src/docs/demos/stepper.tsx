import { Stepper } from "@/components/ui/stepper"

export default function StepperDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Stepper
        steps={["Dispatch", "Retrieve", "Synthesize", "Respond"]}
        current={2}
      />
      <Stepper steps={["Compile", "Approve", "Deploy"]} current={0} />
    </div>
  )
}
