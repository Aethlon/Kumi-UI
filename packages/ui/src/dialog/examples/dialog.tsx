import { Button } from "@kumi/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kumi/ui/dialog"
import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"
import { useDemoValues } from "@kumi/ui/playground"

type DialogValues = { showCloseButton: boolean }

export default function DialogDemo() {
  const v = useDemoValues<DialogValues>("dialog")

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent showCloseButton={v.showCloseButton}>
        <DialogHeader>
          <DialogTitle>Create relay</DialogTitle>
          <DialogDescription>
            Register a new relay channel on the grid.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="demo-relay-id">Relay ID</Label>
          <Input id="demo-relay-id" placeholder="RELAY-0420" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <Button>Create relay</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
