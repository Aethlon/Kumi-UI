import { DirectionProvider, useDirection } from "@kumi/ui/direction"
import { Button } from "@kumi/ui/button"

function DirectionReadout() {
  const { dir, setDir } = useDirection()
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={dir === "ltr" ? "secondary" : "ghost"}
          aria-pressed={dir === "ltr"}
          onClick={() => setDir("ltr")}
        >
          Left to right
        </Button>
        <Button
          type="button"
          size="sm"
          variant={dir === "rtl" ? "secondary" : "ghost"}
          aria-pressed={dir === "rtl"}
          onClick={() => setDir("rtl")}
        >
          Right to left
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
          dir / {dir}
        </span>
      </div>
      <p className="text-sm font-normal text-foreground">
        The quick brown fox aligns to the start of the line. In RTL this paragraph
        flips its reading direction and its text start moves to the right edge.
      </p>
    </div>
  )
}

export default function DirectionDemo() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border/35 bg-card p-4">
      <DirectionProvider>
        <DirectionReadout />
      </DirectionProvider>
    </div>
  )
}
