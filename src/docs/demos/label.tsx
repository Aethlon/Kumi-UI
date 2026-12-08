import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-label">Grid address</Label>
      <Input id="demo-label" placeholder="AETH.GRID/02" />
    </div>
  )
}
