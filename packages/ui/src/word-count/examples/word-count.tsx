import * as React from "react"

import { WordCount } from "@kumi/ui/word-count"
import { Button } from "@kumi/ui/button"
import { Textarea } from "@kumi/ui/textarea"

const SAMPLE =
  "Summarize the relay logs from this morning, highlighting anything that needs a human decision before the next deploy window opens."

const FRAMES = [
  { text: "Tighten the intro to two sentences.", strict: false },
  { text: SAMPLE, strict: false },
  { text: SAMPLE, strict: true },
  { text: "Tighten the intro to two sentences.", strict: true },
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the draft steps through short → long → over-limit every
   2.6s so the figures and limits state tween; it pauses on hover/focus and
   hands over for good on the first pointer/key press or edit. Reduced motion
   pins the first frame. */
export default function WordCountDemo() {
  const [value, setValue] = React.useState(FRAMES[0].text)
  const [strict, setStrict] = React.useState(FRAMES[0].strict)
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => setFrame((current) => current + 1), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  React.useEffect(() => {
    if (handedOver) return
    const next = FRAMES[frame % FRAMES.length]
    setValue(next.text)
    setStrict(next.strict)
  }, [frame, handedOver])

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="grid w-full max-w-lg gap-3"
    >
      <div className="grid gap-1.5">
        <label htmlFor="word-count-demo-field" className="text-xs font-normal text-muted-foreground">
          Prompt
        </label>
        <Textarea
          id="word-count-demo-field"
          value={value}
          rows={4}
          onChange={(event) => {
            setHandedOver(true)
            setValue(event.target.value)
          }}
        />
      </div>
      <WordCount value={value} maxWords={strict ? 20 : undefined} maxCharacters={strict ? 120 : undefined} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={strict} onClick={() => setStrict((v) => !v)}>
          {strict ? "Remove limits" : "Apply limits"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setValue("")}>
          Clear text
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setValue(SAMPLE)}>
          Restore sample
        </Button>
      </div>
    </div>
  )
}
