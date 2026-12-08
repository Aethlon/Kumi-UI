import { Field } from "@/components/ui/field"
import { MaskInput } from "@/components/ui/mask-input"

export default function MaskInputDemo() {
  return (
    <Field label="Run access code">
      <MaskInput mask="####-####" defaultValue="0138" />
    </Field>
  )
}
