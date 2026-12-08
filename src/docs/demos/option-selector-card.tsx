import { OptionSelectorCard } from "@/components/ui/option-selector-card"

export default function OptionSelectorCardDemo() {
  return (
    <OptionSelectorCard
      defaultValue="balanced"
      options={[
        { value: "careful", title: "Careful", description: "Ask before every tool call" },
        { value: "balanced", title: "Balanced", description: "Ask before writes, run reads freely" },
        { value: "hands-off", title: "Hands-off", description: "Run everything, report afterwards" },
      ]}
    />
  )
}
