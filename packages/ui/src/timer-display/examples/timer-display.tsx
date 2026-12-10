import { TimerDisplay } from "@kumi/ui/timer-display"

export default function TimerDisplayDemo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <TimerDisplay label="Session" />
      <p className="max-w-md text-sm font-normal text-muted-foreground">
        Start, pause, and reset with the controls on the card. The readout is a{" "}
        <span className="font-dotmatrix text-xs">role="timer"</span> region.
      </p>
    </div>
  )
}
