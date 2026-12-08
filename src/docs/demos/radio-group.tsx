import { useState } from "react"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDemo() {
  const [channel, setChannel] = useState("primary")

  return (
    <RadioGroup value={channel} onValueChange={(value) => setChannel(String(value))}>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="primary" id="demo-radio-primary" />
        <Label htmlFor="demo-radio-primary" className="font-normal">
          Primary channel
        </Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="mirror" id="demo-radio-mirror" />
        <Label htmlFor="demo-radio-mirror" className="font-normal">
          Mirror channel
        </Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="archive" id="demo-radio-archive" />
        <Label htmlFor="demo-radio-archive" className="font-normal">
          Archive channel
        </Label>
      </div>
      <p className="pt-2 font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {channel.toUpperCase()}
      </p>
    </RadioGroup>
  )
}
