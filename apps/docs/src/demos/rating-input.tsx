import { RatingInput } from "@kumi/ui/rating-input"
import { Field } from "@kumi/ui/field"

export default function RatingInputDemo() {
  return (
    <Field label="Run quality">
      <RatingInput defaultValue={4} />
    </Field>
  )
}
