import { GeneratedTextCard } from "@kumi/ui/generated-text-card"

const TEXTS = [
  "I consolidated the release notes into a short summary for the team. The changelog now leads with the three changes that affect daily work: faster search, clearer error messages, and a quieter notification tray.",
  "Here is a tighter version: search is faster, errors explain the fix, and notifications stay out of the way until they matter. Everything else moved below the fold where it belongs.",
  "A longer variant with supporting detail: the migration ran cleanly on the staging project, the rollback plan is documented, and the dashboard now matches the numbers finance reported last quarter.",
]

export default function GeneratedTextCardDemo() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3">
      <GeneratedTextCard title="Release summary" texts={TEXTS} speed={14} chunk={3} />
      <GeneratedTextCard
        variant="quiet"
        size="sm"
        title="Empty draft"
        texts={[]}
        emptyLabel="No draft yet — regenerate becomes available once text arrives."
      />
    </div>
  )
}
