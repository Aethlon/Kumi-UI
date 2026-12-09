import { TextArea } from "@kumi/ui/text-area"

export default function TextAreaDemo() {
  return (
    <TextArea
      label="System instructions"
      defaultValue="Keep responses concise, pure monochrome, and citation-backed."
      maxLength={240}
      onSubmit={() => {}}
    />
  )
}
