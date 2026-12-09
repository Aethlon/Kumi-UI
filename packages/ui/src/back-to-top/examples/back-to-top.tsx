import * as React from "react"

import { BackToTop } from "@kumi/ui/back-to-top"
import { Button } from "@kumi/ui/button"

const SECTIONS = [
  "Tokens settle before surfaces.",
  "Motion uses eased tweens without spring bounce.",
  "Monochrome carries the hierarchy; teal marks live state.",
  "Touch targets stay generous on compact screens.",
  "Scroll past the fold to reveal the return action.",
  "Clicking resets the scroll position smoothly to zero.",
]

export default function BackToTopDemo() {
  const scrollerRef = React.useRef<HTMLDivElement>(null)

  function scrollToBottom() {
    const el = scrollerRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }

  return (
    <div className="relative w-full max-w-md rounded-2xl bg-card/60">
      <div
        ref={scrollerRef}
        className="h-52 overflow-y-auto px-5 py-4 pr-14"
        tabIndex={0}
        aria-label="Scrollable preview region"
      >
        <div className="flex items-center justify-between gap-3 pb-3">
          <span className="text-micro">Scroll preview</span>
          <Button size="xs" variant="ghost" onClick={scrollToBottom}>
            Jump down
          </Button>
        </div>
        <div className="grid gap-3">
          {SECTIONS.map((line, index) => (
            <p key={index} className="text-sm leading-relaxed text-muted-foreground">
              <span className="mr-2 font-dotmatrix text-xs text-foreground">
                0{index + 1}
              </span>
              {line}
            </p>
          ))}
        </div>
      </div>
      <BackToTop
        target={scrollerRef}
        threshold={36}
        className="absolute right-4 bottom-4 z-10"
      />
    </div>
  )
}
