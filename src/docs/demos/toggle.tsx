import { Toggle } from "@/components/ui/toggle"

export default function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle>Pin</Toggle>
      <Toggle variant="outline">Mute</Toggle>
      <Toggle size="sm">Small</Toggle>
      <Toggle disabled>Disabled</Toggle>
    </div>
  )
}
