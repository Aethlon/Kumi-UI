import * as React from "react"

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
  const [open, setOpen] = React.useState(false)
  const [relayId, setRelayId] = React.useState("")
  const [created, setCreated] = React.useState<string | null>(null)

  const create = () => {
    const id = relayId.trim() || "RELAY-0420"
    setCreated(id)
    setOpen(false)
    setRelayId("")
  }

  return (
    <div className="grid justify-items-start gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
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
            <Input
              id="demo-relay-id"
              value={relayId}
              placeholder="RELAY-0420"
              onChange={(event) => setRelayId(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") create()
              }}
            />
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button onClick={create}>Create relay</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {created ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Relay {created} created
        </p>
      ) : null}
    </div>
  )
}
