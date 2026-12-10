import { BlurText } from "@kumi/ui/blur-text"

export default function BlurTextDemo() {
  return (
    <div className="grid w-full min-w-0 max-w-md gap-5">
      <div className="grid gap-1.5">
        <span className="font-dotmatrix text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
          split · words
        </span>
        <h2>
          <BlurText
            text="Interfaces that resolve with intent"
            loop
            className="text-2xl font-semibold tracking-tight text-foreground"
          />
        </h2>
      </div>
      <div className="grid gap-1.5">
        <span className="font-dotmatrix text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
          split · chars
        </span>
        <p>
          <BlurText
            text="Kinetic typography"
            split="chars"
            loop
            loopDelayMs={2600}
            className="font-dotmatrix text-xs tracking-[0.22em] text-muted-foreground uppercase"
          />
        </p>
      </div>
      <p className="text-xs font-normal text-muted-foreground">
        Hover or focus to hold the loop; reduced motion lands on the final line.
      </p>
    </div>
  )
}
