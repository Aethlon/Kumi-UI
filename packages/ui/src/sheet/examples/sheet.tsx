import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Checkbox } from "@kumi/ui/checkbox"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@kumi/ui/sheet"
import { useDemoValues } from "@kumi/ui/playground"

type SheetValues = {
  side: "top" | "right" | "bottom" | "left"
  showCloseButton: boolean
}

export default function SheetDemo() {
  const v = useDemoValues<SheetValues>("sheet")
  const [archived, setArchived] = React.useState(false)

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side={v.side} showCloseButton={v.showCloseButton}>
        <SheetHeader>
          <SheetTitle>Relay inspector</SheetTitle>
          <SheetDescription>
            Live state for the selected relay channel.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4">
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-1 text-sm font-normal text-foreground">
            <Checkbox
              checked={archived}
              onCheckedChange={(next) => setArchived(Boolean(next))}
            />
            Include archived relays
          </label>
          <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
            <p>SCOPE / {archived ? "ALL RELAYS" : "ACTIVE RELAYS"}</p>
            <p>ID / RELAY-0420</p>
            <p>STATE / ACTIVE</p>
            <p>THROTTLE / 62%</p>
            <p>LAST SEEN / 08:41:32</p>
          </div>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          <SheetClose render={<Button />}>Apply</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
