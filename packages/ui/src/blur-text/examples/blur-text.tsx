import { BlurText } from "@kumi/ui/blur-text"

export default function BlurTextDemo() {
  return (
    <div className="grid max-w-md gap-3">
      <h2>
        <BlurText
          text="Interfaces that resolve with intent"
          loop
          className="text-2xl font-semibold tracking-tight text-foreground"
        />
      </h2>
      <p className="text-sm font-normal text-muted-foreground">
        Each word settles from a soft blur as the heading enters view.
      </p>
    </div>
  )
}
