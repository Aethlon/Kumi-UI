import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="grid max-w-sm gap-4">
      <div className="grid gap-2">
        <p className="text-sm font-normal text-foreground">Relay 0420</p>
        <p className="font-normal text-sm text-muted-foreground">
          Primary uplink channel
        </p>
      </div>
      <Separator />
      <div className="flex h-8 items-center gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground">
          THROTTLE
        </span>
        <Separator orientation="vertical" />
        <span className="font-dotmatrix text-xs text-muted-foreground">
          62%
        </span>
      </div>
    </div>
  )
}
