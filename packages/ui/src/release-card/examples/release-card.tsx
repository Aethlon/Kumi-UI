import { ReleaseCard } from "@kumi/ui/release-card"

export function ReleaseCardExample() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <ReleaseCard
        title="Kumi UI"
        version="v2.4.1"
        channel="stable"
        status="latest"
        releasedAt="Dec 10, 2026"
        highlights={[
          "Ten new ops cards for builds, deploys, and incidents",
          "Registry builds are 2× faster on cold cache",
        ]}
        notesHref="/releases/v2.4.1"
      />
      <ReleaseCard
        title="Kumi UI"
        version="v2.5.0-beta.2"
        channel="beta"
        status="draft"
        releasedAt="Dec 12, 2026"
        highlights={["Preview: streaming diagnostics runs"]}
        notesHref="/releases/v2.5.0-beta.2"
        notesLabel="Beta notes"
      />
    </div>
  )
}
