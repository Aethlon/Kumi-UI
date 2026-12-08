import { Button } from "@kumi/ui/button"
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
        <div className="grid gap-1 p-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="ghost" />}>Close</DrawerClose>
          <Button>Apply</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
