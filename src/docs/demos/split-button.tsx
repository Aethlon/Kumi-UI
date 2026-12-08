import { SplitButton } from "@/components/ui/split-button"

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
