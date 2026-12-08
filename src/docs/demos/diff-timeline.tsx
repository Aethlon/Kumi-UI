import { DiffTimeline } from "@/components/ui/diff-timeline"

export default function DiffTimelineDemo() {
  return (
    <DiffTimeline
      files={[
        {
          path: "src/components/ui/inline-diff.tsx",
          added: 128,
          removed: 34,
          edits: [
            { label: "Add InlineDiff prose renderer", added: 96, removed: 0 },
            { label: "Rework segment state", added: 32, removed: 34 },
          ],
        },
        {
          path: "src/docs/catalog.ts",
          added: 12,
          removed: 3,
          edits: [
            { label: "Register Developer entries", added: 12, removed: 3 },
          ],
        },
        {
          path: "src/lib/index.ts",
          added: 3,
          removed: 1,
          edits: [
            { label: "Export new components", added: 3, removed: 1 },
          ],
        },
        {
          path: "src/components/ui/diff-viewer.tsx",
          added: 0,
          removed: 8,
          edits: [],
        },
      ]}
    />
  )
}
