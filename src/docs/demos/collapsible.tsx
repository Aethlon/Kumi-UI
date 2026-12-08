import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDownIcon } from "@/lib/icons"

export default function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="max-w-md">
      <CollapsibleTrigger render={<Button variant="ghost" />}>
        <ChevronDownIcon />
        Relay details
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-3 grid gap-1 rounded-xl bg-muted/40 p-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
