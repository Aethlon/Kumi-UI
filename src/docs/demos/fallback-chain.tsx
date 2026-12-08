import { FallbackChain } from "@/components/ui/fallback-chain"

export default function FallbackChainDemo() {
  return (
    <FallbackChain
      title="Summarize thread #A013F"
      responseLabel="Summary served"
      models={[
        { name: "claude-sonnet-4", status: "failed", latency: 812, detail: "Provider timeout after 800 ms" },
        { name: "gpt-5-mini", status: "ok", latency: 431 },
        { name: "llama-3.3-70b", status: "skipped", detail: "Not needed" },
      ]}
    />
  )
}
