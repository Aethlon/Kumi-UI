import * as React from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@kumi/ui/accordion"
import { useDemoValues } from "@kumi/ui/playground"

type AccordionValues = { multiple: boolean }

const VALUES = ["what", "springs", "theme"] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function AccordionDemo() {
  const v = useDemoValues<AccordionValues>("accordion")
  const [value, setValue] = React.useState<string[]>(["what"])
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % VALUES.length
    setValue([VALUES[indexRef.current]])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <Accordion
        multiple={v.multiple}
        value={value}
        onValueChange={(next) => {
          loop.handOver()
          setValue(next)
        }}
        className="w-full"
      >
        <AccordionItem value="what">
          <AccordionTrigger>What is System 02?</AccordionTrigger>
          <AccordionContent>
            <p className="font-normal text-sm text-muted-foreground">
              A matte monochrome component library built on Base UI.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="springs">
          <AccordionTrigger>Does it use springs?</AccordionTrigger>
          <AccordionContent>
            <p className="font-normal text-sm text-muted-foreground">
              No. Every transition is a fixed tween with a snappy or smooth
              curve.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="theme">
          <AccordionTrigger>Can I flip to light mode?</AccordionTrigger>
          <AccordionContent>
            <p className="font-normal text-sm text-muted-foreground">
              Yes. The theme control toggles the .light class on the root.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
