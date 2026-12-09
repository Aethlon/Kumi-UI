import { TextField } from "@kumi/ui/text-field"

export default function TextFieldDemo() {
  return (
    <TextField
      label="Workspace slug"
      prefix="kumi.sh/"
      defaultValue="aethlon-core"
      hint="Used in public registry URLs."
      maxLength={32}
      copyable
    />
  )
}
