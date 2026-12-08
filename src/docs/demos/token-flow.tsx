import { TokenFlow } from "@/components/ui/token-flow"

export default function TokenFlowDemo() {
  return (
    <TokenFlow
      inputs={[
        { label: "Chat prompts", value: 1_240_000 },
        { label: "Uploaded files", value: 486_000 },
        { label: "Tool results", value: 318_000 },
        { label: "Memory recall", value: 214_000 },
      ]}
      models={[
        { label: "Mini", value: 920_000 },
        { label: "Standard", value: 860_000 },
        { label: "Pro", value: 478_000 },
      ]}
      outcomes={[
        { label: "Answers", value: 1_540_000 },
        { label: "Tool calls", value: 402_000 },
        { label: "Drafts", value: 188_000 },
        { label: "Retries", value: 128_000 },
      ]}
    />
  )
}
