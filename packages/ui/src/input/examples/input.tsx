import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"
import { useDemoValues } from "@kumi/ui/playground"

type InputValues = {
  disabled: boolean
  invalid: boolean
  placeholder: string
}

export default function InputDemo() {
  const v = useDemoValues<InputValues>("input")

  return (
    <div className="grid w-80 max-w-sm gap-2">
      <Label htmlFor="demo-input">Callsign</Label>
      <Input
        id="demo-input"
        placeholder={v.placeholder}
        disabled={v.disabled}
        aria-invalid={v.invalid || undefined}
      />
      <p className="font-normal text-xs text-muted-foreground">
        {v.invalid
          ? "Check the callsign format and try again."
          : "Filled matte surface, brand caret, no border box."}
      </p>
    </div>
  )
}
