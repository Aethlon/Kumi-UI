import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"

export default function LabelDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-label">Grid address</Label>
      <Input id="demo-label" placeholder="AETH.GRID/02" />
    </div>
  )
}
