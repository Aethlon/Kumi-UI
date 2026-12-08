import { WidgetCard } from "@/components/ui/widget-card"

export default function WidgetCardDemo() {
  return (
    <WidgetCard
      title="Tokens today"
      footer={
        <p className="text-sm font-normal text-muted-foreground">
          Across 128 runs on the live grid.
        </p>
      }
    >
      <p className="font-dotmatrix text-2xl text-foreground">42,180</p>
      <p className="text-sm font-normal text-muted-foreground">18,240 in · 11,940 out</p>
    </WidgetCard>
  )
}
