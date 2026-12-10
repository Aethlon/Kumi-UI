import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Checkbox } from "@kumi/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@kumi/ui/drawer"
import { useDemoValues } from "@kumi/ui/playground"

type DrawerValues = { showSwipeHandle: boolean }

export default function DrawerDemo() {
  const v = useDemoValues<DrawerValues>("drawer")
  const [paused, setPaused] = React.useState(false)

  return (
    <Drawer showSwipeHandle={v.showSwipeHandle}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Relay inspector</DrawerTitle>
          <DrawerDescription>
            Live state for the selected relay channel.
          </DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-3 p-4">
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-1 text-sm font-normal text-foreground">
            <Checkbox
              checked={paused}
              onCheckedChange={(next) => setPaused(Boolean(next))}
            />
            Pause reporting
          </label>
          <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
            <p>ID / RELAY-0420</p>
            <p>STATE / {paused ? "PAUSED" : "ACTIVE"}</p>
            <p>THROTTLE / 62%</p>
          </div>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="ghost" />}>Close</DrawerClose>
          <DrawerClose render={<Button />}>Apply</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
