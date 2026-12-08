import { DocumentViewer } from "@/components/ui/document-viewer"

export default function DocumentViewerDemo() {
  return (
    <DocumentViewer
      title="Relay telemetry handbook"
      pages={[
        "Section 1 — Heartbeats arrive every 30 seconds from each relay channel. Two consecutive misses mark the relay offline and page the operator on call.",
        "Section 2 — Throttle is reported as a percentage of the link budget. Values above 90% for five minutes trigger an automatic mirror failover.",
        "Section 3 — Frames are checksummed before storage. Corrupt frames are quarantined and counted in the nightly integrity report.",
      ]}
    />
  )
}
