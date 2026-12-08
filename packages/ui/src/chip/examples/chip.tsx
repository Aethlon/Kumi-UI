import { useEffect, useState } from "react"

import { Chip } from "@kumi/ui/chip"
import { useDemoValues } from "@kumi/ui/playground"

type ChipValues = {
  variant: "default" | "secondary" | "muted" | "outline" | "brand"
  selected: boolean
}

export default function ChipDemo() {
  const v = useDemoValues<ChipValues>("chip")
  const [removed, setRemoved] = useState(false)

  /* Changing a playground control brings the chip back so every
     combination stays visible after a remove. */
  useEffect(() => {
    setRemoved(false)
  }, [v.variant, v.selected])

  return (
    <div className="flex flex-wrap items-center gap-2">
      {removed ? (
        <span className="font-dotmatrix text-xs text-muted-foreground">
          CHIP REMOVED — CHANGE A CONTROL TO RESTORE
        </span>
      ) : (
        <Chip
          variant={v.variant}
          selected={v.selected}
          onRemove={() => setRemoved(true)}
        >
          pinned
        </Chip>
      )}
    </div>
  )
}
