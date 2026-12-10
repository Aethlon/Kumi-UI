import * as React from "react"

import { SheetModal } from "@kumi/ui/sheet-modal"

export default function SheetModalExample() {
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="grid justify-items-start gap-3">
      <SheetModal
        title="Share relay"
        description="Anyone with this link can open the live feed."
        meta="REL-0420 / link"
        onOpenChange={(open) => setLast(open ? "opened" : "closed")}
      >
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          kumi.example/r/rel-0420
        </p>
        <p className="mt-2 text-sm font-normal text-muted-foreground">
          The link expires when the relay rotates its key.
        </p>
      </SheetModal>
      {last ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Sheet / {last}
        </p>
      ) : null}
    </div>
  )
}
