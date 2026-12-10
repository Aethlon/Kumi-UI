import { FloatingPanel } from "@kumi/ui/floating-panel"

export default function FloatingPanelExample() {
  return (
    <FloatingPanel
      title="Relay RELAY-0420"
      description="Live summary while you keep working."
      meta="REL-0420 / live"
      corner="bottom-right"
      footer={
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          62% throttle / 1s sampling
        </p>
      }
    >
      <p className="text-muted-foreground">
        The page behind this panel stays interactive.
      </p>
    </FloatingPanel>
  )
}
