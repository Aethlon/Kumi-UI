import { DrawerBottom } from "@kumi/ui/drawer-bottom"

export default function DrawerBottomExample() {
  return (
    <DrawerBottom
      title="Relay actions"
      description="Actions apply to RELAY-0420 immediately."
      meta="REL-0420 / ready"
    >
      <p className="text-muted-foreground">
        Pause reporting, drain the buffer, or remove the relay from the
        active roster.
      </p>
    </DrawerBottom>
  )
}
