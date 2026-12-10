import { DrawerRight } from "@kumi/ui/drawer-right"

export default function DrawerRightExample() {
  return (
    <DrawerRight
      title="Relay inspector"
      description="Live state for the selected relay channel."
      meta="REL-0420 / active"
    >
      <div className="grid gap-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
        <p>ID / RELAY-0420</p>
        <p>State / Active</p>
        <p>Throttle / 62%</p>
        <p>Last seen / 08:41:32</p>
      </div>
    </DrawerRight>
  )
}
