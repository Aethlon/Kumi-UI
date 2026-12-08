import { ColorPicker } from "@/components/ui/color-picker"
import { Field } from "@/components/ui/field"

export default function ColorPickerDemo() {
  return (
    <Field label="Accent color">
      <ColorPicker />
    </Field>
  )
}
