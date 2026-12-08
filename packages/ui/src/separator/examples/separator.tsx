import { Separator } from "@kumi/ui/separator"
import { useDemoValues } from "@kumi/ui/playground"

type SeparatorValues = { orientation: "horizontal" | "vertical" }

export default function SeparatorDemo() {
  const v = useDemoValues<SeparatorValues>("separator")

  if (v.orientation === "vertical") {
    return (
      <div className="flex h-16 items-center gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground">
          THROTTLE
        </span>
        <Separator orientation="vertical" />
        <span className="font-dotmatrix text-xs text-muted-foreground">62%</span>
      </div>
    )
  }

  return (
    <div className="grid w-80 max-w-sm gap-4">
      <div className="grid gap-2">
        <p className="font-normal text-sm text-foreground">Relay 0420</p>
        <p className="font-normal text-sm text-muted-foreground">
          Primary uplink channel
        </p>
      </div>
      <Separator orientation="horizontal" />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        STATE / ACTIVE
      </p>
    </div>
  )
}
