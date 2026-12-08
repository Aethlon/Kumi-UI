import { ColorPicker } from "@kumi/ui/color-picker"
import { Field } from "@kumi/ui/field"

export default function ColorPickerDemo() {
  return (
    <Field label="Accent color">
      <ColorPicker />
    </Field>
  )
}
