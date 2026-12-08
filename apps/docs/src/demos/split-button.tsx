import { SplitButton } from "@kumi/ui/split-button"

export default function SplitButtonDemo() {
  return (
    <SplitButton
      label="Deploy relay"
      items={[
        { label: "Deploy to staging" },
        { label: "Deploy without checks" },
        { label: "Delete relay", destructive: true },
      ]}
    />
  )
}
