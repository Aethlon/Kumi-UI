import { TipsPanel } from "@kumi/ui/tips-panel"

export default function TipsPanelDemo() {
  return (
    <TipsPanel
      tips={[
        { id: "t1", title: "Pin retry budget", description: "Limit fallback chains to 3 hops to keep p95 under 800 ms.", actionLabel: "Apply cap" },
        { id: "t2", title: "Mask secrets", description: "Redact tokens before trace spans leave sandbox.", actionLabel: "Enable rule" },
        { id: "t3", title: "Cache embeddings", description: "Deduplicate repo reads across worker shards.", actionLabel: "Turn on" },
      ]}
    />
  )
}
