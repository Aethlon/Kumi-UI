import { useState } from "react"
import { GeneratedTextCard } from "@kumi/ui/generated-text-card"
import { useDemoValues } from "@kumi/ui/playground"

const TEXTS = [
  "I consolidated the release notes into a short summary for the team. The changelog now leads with the three changes that affect daily work: faster search, clearer error messages, and a quieter notification tray.",
  "Here is a tighter version: search is faster, errors explain the fix, and notifications stay out of the way until they matter. Everything else moved below the fold where it belongs.",
  "A longer variant with supporting detail: the migration ran cleanly on the staging project, the rollback plan is documented, and the dashboard now matches the numbers finance reported last quarter.",
]

type Values = {
  variant: "default" | "quiet"
  size: "md" | "sm"
  disabled: boolean
}

export default function GeneratedTextCardDemo() {
  const v = useDemoValues<Values>("generated-text-card")
  const [status, setStatus] = useState("Streaming live release notes · press Regenerate for alternatives")

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
      <div className="grid gap-4 md:grid-cols-2">
        <GeneratedTextCard
          title="Release summary"
          texts={TEXTS}
          speed={14}
          chunk={3}
          loop
          variant={v.variant}
          size={v.size}
          disabled={v.disabled}
          onCopy={(copied) => setStatus(`Copied ${copied.split(/\s+/).length} words to clipboard`)}
          onRegenerate={(idx) => setStatus(`Switched to variant #${idx + 1}`)}
        />
        <GeneratedTextCard
          variant="quiet"
          size="sm"
          title="Empty draft"
          texts={[]}
          emptyLabel="No draft yet — regenerate becomes available once text arrives."
        />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
