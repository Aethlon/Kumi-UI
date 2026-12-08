import { RetrievalResult } from "@/components/ui/retrieval-result"

export default function RetrievalResultDemo() {
  return (
    <RetrievalResult
      rank={1}
      score={0.92}
      source="HANDBOOK §4.2"
      text="Heartbeats arrive every 30 seconds; two consecutive misses mark a relay offline and page the operator on call."
    />
  )
}
