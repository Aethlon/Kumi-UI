import { TagInput } from "@kumi/ui/tag-input"
import { Field } from "@kumi/ui/field"

export default function TagInputDemo() {
  return (
    <Field label="Tags" hint="Enter or comma to add, backspace to remove.">
      <TagInput defaultTags={["telemetry", "grid"]} />
    </Field>
  )
}
