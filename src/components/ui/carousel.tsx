import * as React from "react"

import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

function Carousel({
  slides,
  label = "Carousel",
  autoplayMs,
  className,
}: {
  slides: React.ReactNode[]
  label?: string
  autoplayMs?: number
  className?: string
}) {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const safe = slides.length > 0 ? ((index % slides.length) + slides.length) % slides.length : 0

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!autoplayMs || paused || reducedMotion || slides.length < 2) return
    const id = window.setInterval(
      () => setIndex((current) => current + 1),
      autoplayMs,
    )
    return () => window.clearInterval(id)
  }, [autoplayMs, paused, reducedMotion, slides.length])

  function go(next: number) {
    setIndex(next)
  }

  return (
    <div
      data-slot="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(safe + 1)
        if (event.key === "ArrowLeft") go(safe - 1)
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setPaused(false)
      }}
      className={cn("group relative w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      <div
        className="flex transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]"
        style={{ transform: `translateX(-${safe * 100}%)` }}
      >
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${slides.length}`}
            aria-hidden={slideIndex !== safe}
            inert={slideIndex !== safe}
            className="min-h-48 w-full shrink-0 p-6"
          >
            {slide}
          </div>
        ))}
      </div>
      {slides.length > 1 ? (
        <>
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Previous slide"
            onClick={() => go(safe - 1)}
            className="absolute top-1/2 left-3 -translate-y-1/2 opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Next slide"
            onClick={() => go(safe + 1)}
            className="absolute top-1/2 right-3 -translate-y-1/2 opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronRightIcon />
          </Button>
          <div className="absolute inset-x-0 bottom-1 flex justify-center gap-1.5">
            {slides.map((_, dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`Go to slide ${dot + 1}`}
                aria-current={dot === safe || undefined}
                onClick={() => go(dot)}
                className="group/dot flex size-6 items-center justify-center rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-smooth)]",
                    dot === safe
                      ? "w-5 bg-brand"
                      : "w-1.5 bg-muted-foreground/40 group-hover/dot:bg-muted-foreground",
                  )}
                />
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}

export { Carousel }
