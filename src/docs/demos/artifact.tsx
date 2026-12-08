import { Artifact } from "@/components/ui/artifact"
import { Button } from "@/components/ui/button"

export default function ArtifactDemo() {
  return (
    <Artifact
      title="settings.tsx"
      version="V3"
      actions={<Button size="sm" variant="secondary">Apply</Button>}
      footer="REVISION 3/3 · GENERATED 08:41:52"
    >
      <p className="text-sm font-normal text-muted-foreground">
        Consolidated the settings panels into a single shell using the
        existing Field and SegmentedControl primitives.
      </p>
    </Artifact>
  )
}
