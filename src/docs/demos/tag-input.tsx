import { TagInput } from "@/components/ui/tag-input"
import { Field } from "@/components/ui/field"

export default function TagInputDemo() {
  return (
    <Field label="Tags" hint="Enter or comma to add, backspace to remove.">
      <TagInput defaultTags={["telemetry", "grid"]} />
    </Field>
  )
}
