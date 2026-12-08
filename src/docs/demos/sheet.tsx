import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Relay inspector</SheetTitle>
          <SheetDescription>
            Live state for the selected relay channel.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-1 px-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
          <p>LAST SEEN / 08:41:32</p>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          <Button>Apply</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
