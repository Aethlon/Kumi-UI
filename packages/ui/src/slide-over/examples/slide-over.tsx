import { SlideOver } from "@kumi/ui/slide-over"

export default function SlideOverExample() {
  return (
    <SlideOver
      title="Relay details"
      description="Configuration snapshot for the selected relay."
      meta="REL-0420 / v3"
    >
      <div className="grid gap-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
        <p>Endpoint / ingest-01</p>
        <p>Retention / 30d</p>
        <p>Sampling / 1s</p>
      </div>
    </SlideOver>
  )
}
