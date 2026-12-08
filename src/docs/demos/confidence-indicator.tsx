import { ConfidenceIndicator } from "@/components/ui/confidence-indicator"

export default function ConfidenceIndicatorDemo() {
  return (
    <div className="grid gap-4">
      <ConfidenceIndicator value={92} label="Retrieval relevance" />
      <ConfidenceIndicator value={57} label="Plan confidence" />
      <ConfidenceIndicator value={23} label="Extraction match" />
    </div>
  )
}
