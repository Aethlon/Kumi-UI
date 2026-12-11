import * as React from "react"

import { FaqBlock, type FaqBlockItem, type FaqBlockMode } from "@kumi/ui/faq-block"
import { useDemoValues } from "@kumi/ui/playground"

const ITEMS: FaqBlockItem[] = [
  {
    id: "shipping",
    question: "How long does shipping take?",
    answer:
      "Orders ship within two business days. Standard delivery arrives in 3–5 business days, with tracking sent as soon as the parcel leaves the studio.",
  },
  {
    id: "returns",
    question: "Can I return or exchange an item?",
    answer:
      "Yes. You have 30 days to return an unused item for a full refund, and exchanges ship free both ways. Start the return from your order email.",
  },
  {
    id: "warranty",
    question: "What does the warranty cover?",
    answer:
      "Every physical product carries a two-year warranty covering defects in materials and workmanship. Accidental damage is covered for the first year.",
  },
  {
    id: "support",
    question: "How do I reach a human?",
    answer:
      "Message support from the footer link below or reply to any order email. We answer within one business day, usually much sooner.",
  },
]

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

export default function FaqBlockDemo() {
  const v = useDemoValues<{ mode: FaqBlockMode; variant: "default" | "card" }>("faq-block")
  const [stage, setStage] = React.useState(0)
  const [userOpenIds, setUserOpenIds] = React.useState<string[] | null>(null)
  const loop = useLivingLoop(() => setStage((value) => value + 1))

  /* A playground change takes over from the autoplay loop. */
  const openIds = userOpenIds ?? [ITEMS[stage % ITEMS.length].id]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-4">
      <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
        {v.mode.toUpperCase()} · OPEN {String(openIds.length).padStart(2, "0")}/
        {String(ITEMS.length).padStart(2, "0")}
      </p>

      <FaqBlock
        variant={v.variant}
        eyebrow="Support"
        title="Frequently asked questions"
        description="Shipping, returns, warranty — answered before you need to ask twice."
        items={ITEMS}
        mode={v.mode}
        value={openIds}
        onValueChange={(next) => {
          loop.handOver()
          setUserOpenIds(next)
        }}
        footer={
          <p className="font-normal">
            Still stuck?{" "}
            <a
              href="#support"
              className="font-normal text-foreground underline underline-offset-4 transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Contact support
            </a>
          </p>
        }
      />
    </div>
  )
}
