import * as React from "react"

import { Button } from "../button/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function Carousel({
  slides,
  label = "Carousel",
  autoplayMs = 3400,
  className,
}: {
  slides: React.ReactNode[]
  label?: string
  autoplayMs?: number
  className?: string
}) {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [userPaused, setUserPaused] = React.useState(false)
  const [interacted, setInteracted] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const safe = slides.length > 0 ? ((index % slides.length) + slides.length) % slides.length : 0
  const autoplaying = !paused && !userPaused && !interacted && !reducedMotion

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!autoplayMs || !autoplaying || slides.length < 2) return
    const id = window.setInterval(
      () => setIndex((current) => current + 1),
      autoplayMs,
    )
    return () => window.clearInterval(id)
  }, [autoplayMs, autoplaying, slides.length])

  // Any deliberate navigation hands the carousel over for good.
  function go(next: number) {
    setInteracted(true)
    setIndex(next)
  }

  const autoplayState = interacted
    ? "handed-over"
    : userPaused
      ? "paused"
      : reducedMotion
        ? "static"
        : paused
          ? "paused"
          : "running"

  return (
    <div
      data-slot="carousel"
      data-autoplay={autoplayState}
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
      className={cn(
        "group relative w-full max-w-lg overflow-hidden rounded-2xl border border-border/35 bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <div
        data-slot="carousel-track"
        className="flex transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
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
            data-active={slideIndex === safe || undefined}
            className={cn(
              "flex min-h-36 w-full shrink-0 flex-col justify-center px-6 py-7 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:px-8",
              slideIndex === safe ? "opacity-100" : "opacity-0",
            )}
          >
            {slide}
          </div>
        ))}
      </div>
      {slides.length > 1 ? (
        <>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Previous slide"
            onClick={() => go(safe - 1)}
            className="absolute top-1/2 left-2 -translate-y-1/2 text-muted-foreground/70 transition-[color,opacity,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.94] max-sm:size-11"
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Next slide"
            onClick={() => go(safe + 1)}
            className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground/70 transition-[color,opacity,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.94] max-sm:size-11"
          >
            <ChevronRightIcon />
          </Button>
          <div className="flex items-center justify-between gap-3 border-t border-border/20 px-6 py-2.5 sm:px-8">
            <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground tabular-nums uppercase">
              {String(safe + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5 max-sm:gap-4">
              {slides.map((_, dot) => (
                <button
                  key={dot}
                  type="button"
                  aria-label={`Go to slide ${dot + 1}`}
                  aria-current={dot === safe || undefined}
                  onClick={() => go(dot)}
                  className="group/dot relative flex h-4 items-center justify-center rounded-full outline-none after:absolute after:-inset-3.5 after:content-[''] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    className={cn(
                      "h-1 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      dot === safe
                        ? "w-5 bg-brand"
                        : "w-1.5 bg-muted-foreground/35 group-hover/dot:bg-muted-foreground/75",
                    )}
                  />
                </button>
              ))}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-label={userPaused ? "Play autoplay" : "Pause autoplay"}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((value) => !value)}
              className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase max-sm:min-h-11"
            >
              {userPaused ? "Play" : "Pause"}
            </Button>
          </div>
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            Slide {safe + 1} of {slides.length}
          </p>
        </>
      ) : null}
    </div>
  )
}

export { Carousel }
