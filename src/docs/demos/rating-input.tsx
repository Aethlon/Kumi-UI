import { RatingInput } from "@/components/ui/rating-input"
import { Field } from "@/components/ui/field"

export default function RatingInputDemo() {
  return (
    <Field label="Run quality">
      <RatingInput defaultValue={4} />
    </Field>
  )
}
