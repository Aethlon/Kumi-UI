import { Field } from "@/components/ui/field"
import { PasswordInput } from "@/components/ui/password-input"

export default function PasswordInputDemo() {
  return (
    <Field label="Access key" hint="Stored encrypted. Toggle to reveal.">
      <PasswordInput placeholder="••••••••••" />
    </Field>
  )
}
