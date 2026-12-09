import { ProgressTracker } from "@kumi/ui/progress-tracker"

export default function ProgressTrackerDemo() {
  return (
    <ProgressTracker
      steps={[
        { id: "1", label: "Connect repository", detail: "Aethlon/components linked" },
        { id: "2", label: "Index design tokens", detail: "42 variables verified" },
        { id: "3", label: "Enable sandbox runner", detail: "Configure isolated container" },
        { id: "4", label: "Invite reviewers", detail: "Set required approval count" },
      ]}
    />
  )
}
