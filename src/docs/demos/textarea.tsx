import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-textarea">Operator note</Label>
      <Textarea
        id="demo-textarea"
        placeholder="Log observations for the relay operator."
        className="min-h-24"
      />
    </div>
  )
}
