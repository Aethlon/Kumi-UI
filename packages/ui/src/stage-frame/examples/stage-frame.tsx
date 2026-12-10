import { Badge } from "@kumi/ui/badge"
import { StageFrame } from "@kumi/ui/stage-frame"

export default function StageFrameDemo() {
  return (
    <StageFrame
      label="Stage / Preview"
      meta="LIVE"
      collapsible
      footer={
        <>
          <span className="font-dotmatrix text-xs text-muted-foreground">CANVAS / 20PX</span>
          <Badge variant="outline" className="font-dotmatrix">
            READY
          </Badge>
        </>
      }
    >
      <div className="flex w-full max-w-sm min-w-0 flex-col gap-2 rounded-lg border border-border/35 bg-card p-3">
        <span className="text-sm font-normal text-foreground">Preview surface</span>
        <span className="text-sm font-normal text-muted-foreground">
          Content sits centred on the dotted stage. Collapse the frame with the
          header toggle.
        </span>
      </div>
    </StageFrame>
  )
}
