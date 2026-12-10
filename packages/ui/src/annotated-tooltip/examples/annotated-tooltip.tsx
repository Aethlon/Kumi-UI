import { AnnotatedTooltip } from "@kumi/ui/annotated-tooltip"

const NOTES = [
  {
    annotation: "01",
    title: "Run search",
    description: "Filter the lane by status, agent or branch.",
    meta: "cmd+k",
    className: "absolute top-6 left-6",
  },
  {
    annotation: "02",
    title: "Live lane",
    description: "Streaming telemetry from the active run.",
    meta: "08:42:10",
    className: "absolute top-6 right-6",
  },
  {
    annotation: "03",
    title: "Approvals",
    description: "Runs waiting on a human decision land here.",
    meta: "queue 02",
    className: "absolute right-6 bottom-6",
  },
] as const

export function AnnotatedTooltipExample() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative min-h-44 w-full overflow-hidden rounded-2xl border border-border/35 bg-background/85 p-4 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]">
        <p className="text-sm font-normal text-muted-foreground">
          Hover or focus a dot to read its annotation.
        </p>
        {NOTES.map((note) => (
          <span key={note.annotation} className={note.className}>
            <AnnotatedTooltip
              annotation={note.annotation}
              title={note.title}
              description={note.description}
              meta={note.meta}
              variant={note.annotation === "02" ? "accent" : "default"}
              triggerLabel={`About ${note.title}`}
            />
          </span>
        ))}
      </div>
      <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
        03 annotations · dotted well
      </p>
    </div>
  )
}

export default AnnotatedTooltipExample
