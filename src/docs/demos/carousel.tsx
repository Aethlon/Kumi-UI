import { Carousel } from "@/components/ui/carousel"

export default function CarouselDemo() {
  return (
    <Carousel
      label="Launch highlights"
      slides={[
        <div key="live" className="grid gap-2">
          <p className="text-lg font-semibold tracking-tight text-foreground">Relay-07 is live</p>
          <p className="text-sm font-normal text-muted-foreground">Healthy path serving runs in eu-west-1.</p>
        </div>,
        <div key="runs" className="grid gap-2">
          <p className="text-lg font-semibold tracking-tight text-foreground">128 runs today</p>
          <p className="text-sm font-normal text-muted-foreground">Planner and reviewer agents are sharing context.</p>
        </div>,
        <div key="next" className="grid gap-2">
          <p className="text-lg font-semibold tracking-tight text-foreground">Next: shared memory</p>
          <p className="text-sm font-normal text-muted-foreground">Runs will resume with their full history intact.</p>
        </div>,
      ]}
    />
  )
}
