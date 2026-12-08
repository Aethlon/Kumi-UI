import { Field } from "@kumi/ui/field"
import { MaskInput } from "@kumi/ui/mask-input"

export default function MaskInputDemo() {
  return (
    <Field label="Run access code">
      <MaskInput mask="####-####" defaultValue="0138" />
    </Field>
  )
}
