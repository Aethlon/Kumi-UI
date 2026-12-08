import { Field } from "@/components/ui/field"
import { NumberInput } from "@/components/ui/number-input"

export default function NumberInputDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Field label="Tokens (k)">
        <NumberInput defaultValue={128} min={0} max={1024} step={8} />
      </Field>
      <Field label="Percent">
        <NumberInput defaultValue={62} min={0} max={100} />
      </Field>
    </div>
  )
}
