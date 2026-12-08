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

  return (
    <div
      data-slot="flip-card"
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={flipped ? "Showing back — activate to flip to front" : "Showing front — activate to flip to back"}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((value) => !value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          setFlipped((value) => !value)
        }
      }}
      className={cn(
        "relative h-56 w-full max-w-sm cursor-pointer outline-none [perspective:1200px] focus-visible:ring-3 focus-visible:ring-ring/50 rounded-2xl",
        className,
      )}
    >
      <div
        className="absolute inset-0 transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <div className="absolute inset-0 flex flex-col justify-center gap-2 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] [backface-visibility:hidden]">
          {front}
        </div>
        <div
          className="absolute inset-0 flex flex-col justify-center gap-2 rounded-2xl bg-brand/10 p-6 shadow-[var(--shadow-card)] [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          {back}
        </div>
      </div>
    </div>
  )
}

export { FlipCard }
