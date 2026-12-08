import * as React from "react"

import { cn } from "@kumi/utils"

function StreamingText({
  text,
  speed = 14,
  chunk = 2,
  showCursor = true,
  onComplete,
  className,
}: {
  text: string
  speed?: number
  chunk?: number
  showCursor?: boolean
  onComplete?: () => void
  className?: string
}) {
  const [count, setCount] = React.useState(0)
  const done = count >= text.length

  React.useEffect(() => {
    setCount(0)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length)
      onComplete?.()
      return
    }
    const id = window.setInterval(() => {
      setCount((current) => {
        const next = Math.min(text.length, current + chunk)
        if (next >= text.length) {
          window.clearInterval(id)
          onComplete?.()
        }
        return next
      })
    }, speed)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, chunk])

  return (
    <span
      data-slot="streaming-text"
      aria-live="polite"
      className={cn("whitespace-pre-wrap", className)}
    >
      {text.slice(0, count)}
      {showCursor && !done ? (
        <span
          aria-hidden
          className="s02-breathe ml-1 inline-block h-[1em] w-[2px] translate-y-[0.15em] rounded-full bg-brand select-none"
        />
      ) : null}
    </span>
  )
}

export { StreamingText }
