import { TextScramble } from "@/components/ui/text-scramble"

export default function TextScrambleDemo() {
  return (
    <div className="grid gap-4">
      <p className="text-base font-normal text-foreground">
        <TextScramble text="Agent run initiated" replayOnHover />
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        <TextScramble text="RELAY-0420 // EU-WEST-1" mono replayOnHover />
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        Hover either line to replay the decode.
      </p>
    </div>
  )
}
