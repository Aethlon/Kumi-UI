import { Field } from "@kumi/ui/field"
import { PasswordInput } from "@kumi/ui/password-input"

export default function PasswordInputDemo() {
  return (
    <Field label="Access key" hint="Stored encrypted. Toggle to reveal.">
      <PasswordInput placeholder="••••••••••" />
    </Field>
  )
}
