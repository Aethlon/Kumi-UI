import * as React from "react"

import { cn } from "@kumi/utils"

function FlipCard({
  front,
  back,
  className,
}: {
  front: React.ReactNode
  back: React.ReactNode
  className?: string
}) {
  const [flipped, setFlipped] = React.useState(false)
  /* Hover flips only where hover is a real signal (fine pointer). On touch
     devices a tap fires mouseenter before click, so hover+toggling click
     would fight and can strand the card mid-flip; there tap toggles. */
  const [canHover, setCanHover] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  )

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(hover: hover) and (pointer: fine)")
    const update = () => setCanHover(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return (
    <div
      data-slot="flip-card"
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={flipped ? "Showing back — activate to flip to front" : "Showing front — activate to flip to back"}
      onMouseEnter={() => {
        if (canHover) setFlipped(true)
      }}
      onMouseLeave={() => {
        if (canHover) setFlipped(false)
      }}
      onClick={() => {
        if (!canHover) setFlipped((value) => !value)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          setFlipped((value) => !value)
        }
      }}
      className={cn(
        /* Both faces are absolutely positioned, so this root has no in-flow
           content to size it: a percentage width inside a shrink-to-fit
           (w-fit) flex/grid parent collapses it to 0px and the faces
           overflow as a narrow pill. The definite width sizes it in normal
           flow; the min-width floor is the same min(24rem, 100%) value
           because a w-fit parent overrides `width` itself, leaving
           min-width as the only channel that guarantees the intended
           max-w-sm width (never wider than the parent). Consumers sizing
           below 24rem via className should pass a min-w-* override too.
           aspect-[4/3] replaces the fixed height, min-h-56 is the floor. */
        "relative aspect-[4/3] min-h-56 w-[min(100%,24rem)] min-w-[min(24rem,100%)] max-w-sm cursor-pointer outline-none [perspective:1200px] focus-visible:ring-3 focus-visible:ring-ring/50 rounded-2xl",
        className,
      )}
    >
      <div
        className="absolute inset-0 transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Faces also toggle `visibility` in sync with the flip (switching
            at the edge-on midpoint): some WebKit builds flatten the 3D
            scene and ignore backface-visibility, painting both faces
            mirrored on top of each other. visibility:hidden guarantees
            the away-facing side never paints, whatever the engine does
            with culling; correct engines see no difference. */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-center gap-2 overflow-hidden rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] transition-[visibility] duration-0",
            flipped
              ? "invisible [transition-delay:calc(var(--duration-layout)*0.5)] motion-reduce:[transition-delay:0ms]"
              : "visible [transition-delay:0ms]",
          )}
        >
          {front}
        </div>
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-center gap-2 overflow-hidden rounded-2xl bg-brand/10 p-6 shadow-[var(--shadow-card)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] transition-[visibility] duration-0",
            flipped
              ? "visible [transition-delay:0ms]"
              : "invisible [transition-delay:calc(var(--duration-layout)*0.5)] motion-reduce:[transition-delay:0ms]",
          )}
          style={{ transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </div>
    </div>
  )
}

export { FlipCard }
