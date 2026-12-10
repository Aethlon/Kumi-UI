import { TextScramble } from "@kumi/ui/text-scramble"

export default function TextScrambleDemo() {
  return (
    <div className="grid w-full min-w-0 max-w-md gap-4">
      <p className="text-base font-normal text-foreground">
        <TextScramble text="Agent run initiated" loop replayOnHover />
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        <TextScramble text="RELAY-0420 // EU-WEST-1" mono loop loopDelayMs={2800} />
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        <TextScramble
          text="resolve from the centre"
          revealDirection="center"
          loop
          loopDelayMs={3200}
        />
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Hover or focus to hold the decode; reduced motion shows the settled line.
      </p>
    </div>
  )
}
