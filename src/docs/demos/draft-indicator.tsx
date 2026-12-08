import { Button } from "@/components/ui/button"
import {
  DraftIndicator,
  useDraftIndicator,
} from "@/components/ui/draft-indicator"

export default function DraftIndicatorDemo() {
  const draft = useDraftIndicator()

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DraftIndicator state="idle" />
      <DraftIndicator state="saved" savedAt="12:04:31" />
      <span className="inline-flex items-center gap-2">
        <DraftIndicator
          state={draft.state}
          savedAt={draft.savedAt}
          onSave={draft.save}
          onRetry={draft.save}
        />
        <Button variant="outline" size="sm" onClick={draft.save}>
          Simulate edit
        </Button>
      </span>
    </div>
  )
}
