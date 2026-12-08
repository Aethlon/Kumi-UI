import { ChartLine, Gear, Pulse, Sparkle } from "@phosphor-icons/react"

import { StarterPrompt, StarterPromptGroup } from "@/components/ui/starter-prompt"

export default function StarterPromptDemo() {
  return (
    <StarterPromptGroup className="max-w-lg">
      <StarterPrompt
        title="Refactor settings"
        description="Consolidate panels using existing tokens"
        icon={<Gear weight="light" />}
      />
      <StarterPrompt
        title="Summarize runs"
        description="What changed in the last 24 hours"
        icon={<Pulse weight="light" />}
      />
      <StarterPrompt
        title="Chart throughput"
        description="Plot runs per minute as a line chart"
        icon={<ChartLine weight="light" />}
      />
      <StarterPrompt
        title="Draft a brief"
        description="Turn the findings into an operator note"
        icon={<Sparkle weight="light" />}
      />
    </StarterPromptGroup>
  )
}
