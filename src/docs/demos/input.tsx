import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-input">Callsign</Label>
      <Input id="demo-input" placeholder="AETHLON-02" />
      <p className="font-normal text-xs text-muted-foreground">
        Filled matte surface, brand caret, no border box.
      </p>
    </div>
  )
}
