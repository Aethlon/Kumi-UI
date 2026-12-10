import { ContentFrame } from "@kumi/ui/content-frame"

export default function ContentFrameDemo() {
  return (
    <ContentFrame
      eyebrow="Changelog"
      meta="08:42"
      title="Relay routing, quietly rebuilt"
      description="A narrower reading measure for release notes and field reports."
      collapsible
      defaultExpanded={false}
      footer={<span className="font-dotmatrix text-xs text-muted-foreground">DOC / 0142</span>}
    >
      <div className="flex flex-col gap-3 text-sm font-normal text-muted-foreground">
        <p>
          The new routing pass keeps every relay on the shortest healthy path
          while holding the matte obsidian surface steady for operators.
        </p>
        <p>
          Expanded sections stay in the reading flow — no overlay, no modal,
          just the next paragraph where you expect it.
        </p>
      </div>
    </ContentFrame>
  )
}
