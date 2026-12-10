import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Modal } from "@kumi/ui/modal"

export default function ModalExample() {
  const [open, setOpen] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  return (
    <div className="grid justify-items-start gap-3">
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Create relay"
        description="Register a new relay channel on the grid."
        meta="REL-0420 / draft"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setSaved(true)
                setOpen(false)
              }}
            >
              Create relay
            </Button>
          </>
        }
      >
        <p className="text-sm font-normal text-muted-foreground">
          The relay joins the active roster and starts reporting telemetry
          immediately.
        </p>
      </Modal>
      {saved ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Relay created
        </p>
      ) : null}
    </div>
  )
}
