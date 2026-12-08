import { Label } from "@kumi/ui/label"
import { Textarea } from "@kumi/ui/textarea"
import { useDemoValues } from "@kumi/ui/playground"

type TextareaValues = {
  disabled: boolean
  invalid: boolean
  placeholder: string
}

export default function TextareaDemo() {
  const v = useDemoValues<TextareaValues>("textarea")

  return (
    <div className="grid w-80 max-w-sm gap-2">
      <Label htmlFor="demo-textarea">Operator note</Label>
      <Textarea
        id="demo-textarea"
        placeholder={v.placeholder}
        disabled={v.disabled}
        aria-invalid={v.invalid || undefined}
        className="min-h-24"
      />
      {v.invalid ? (
        <p className="font-normal text-xs text-muted-foreground">
          A note is required before this relay can close.
        </p>
      ) : null}
    </div>
  )
}
