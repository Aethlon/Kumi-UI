import { DrawerTop } from "@kumi/ui/drawer-top"

export default function DrawerTopExample() {
  return (
    <DrawerTop
      title="Active alerts"
      description="Two relays need attention in the last hour."
      meta="ALERTS / 2 open"
    >
      <div className="grid gap-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
        <p>REL-0420 / gap 12m</p>
        <p>REL-1187 / throttle 92%</p>
      </div>
    </DrawerTop>
  )
}
