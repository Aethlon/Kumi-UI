import * as React from "react"

import { PromptGallery } from "@kumi/ui/prompt-gallery"

const CATEGORIES = ["All", "Cinematic", "Photographic", "Sci-fi", "Illustration"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: the category filter steps through every chip every 2.6s
   so the staggered card grid replays itself. It pauses on hover/focus and
   hands over permanently on the first interaction. */
function PromptGalleryExample() {
  const [used, setUsed] = React.useState("")
  const [category, setCategory] = React.useState("All")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setCategory((current) => {
        const index = CATEGORIES.indexOf(current)
        const next = CATEGORIES[(index + 1) % CATEGORIES.length] ?? "All"
        setUsed(`Showing ${next}`)
        return next
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full min-w-0 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <PromptGallery
        value={category}
        onValueChange={(next) => {
          setStopped(true)
          setCategory(next)
        }}
        onUse={(item) => {
          setStopped(true)
          setUsed(item.prompt)
        }}
        onCopy={(item) => {
          setStopped(true)
          setUsed(`Copied: ${item.prompt}`)
        }}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {used ? used.toUpperCase() : "PICK A CATEGORY CHIP, THEN USE OR COPY A PROMPT"}
      </p>
    </div>
  )
}

export { PromptGalleryExample }
export default PromptGalleryExample
