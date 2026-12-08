import { InlineCitation, SourceCard } from "@/components/ui/source-card"

export default function SourceCardDemo() {
  return (
    <div className="grid max-w-md gap-4">
      <p className="text-sm font-normal text-foreground">
        Vector search returned 128 chunks
        <InlineCitation
          index={1}
          title="Relay telemetry handbook"
          url="https://example.com/telemetry"
          snippet="Heartbeats arrive every 30 seconds; two misses mark a relay offline."
        />
        with relevance scoring applied.
      </p>
      <SourceCard
        title="Relay telemetry handbook"
        url="https://example.com/telemetry"
        snippet="Heartbeats arrive every 30 seconds; two misses mark a relay offline."
      />
    </div>
  )
}
