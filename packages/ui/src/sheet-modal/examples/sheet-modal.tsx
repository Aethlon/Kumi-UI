import { SheetModal } from "@kumi/ui/sheet-modal"

export default function SheetModalExample() {
  return (
    <SheetModal
      title="Share relay"
      description="Anyone with this link can open the live feed."
      meta="REL-0420 / link"
    >
      <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
        kumi.example/r/rel-0420
      </p>
    </SheetModal>
  )
}
