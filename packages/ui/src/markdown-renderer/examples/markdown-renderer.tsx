import * as React from "react"

import { MarkdownRenderer } from "@kumi/ui/markdown-renderer"

const STEPS = [
  ["## Result", "Consolidated the settings layout into **one shell** using existing tokens."].join("\n"),
  [
    "## Result",
    "Consolidated the settings layout into **one shell** using existing tokens.",
    "",
    "- Reused `Field` and `SegmentedControl`",
    "- Removed 3 duplicate panels",
  ].join("\n"),
  [
    "## Result",
    "Consolidated the settings layout into **one shell** using existing tokens.",
    "",
    "- Reused `Field` and `SegmentedControl`",
    "- Removed 3 duplicate panels",
    "",
    "```tsx",
    "export const accent = tokens.brand",
    "```",
    "",
    "See [the guide](https://example.com) for details.",
  ].join("\n"),
] as const

export default function MarkdownRendererDemo() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  // Under reduced motion the full document renders once, statically.
  const [step, setStep] = React.useState(reduced ? STEPS.length - 1 : 0)

  // Calm autoplay: blocks accrete (paragraph → list → code + link) every
  // 2.6s, restaging the block entrance each time. Pauses on hover/focus,
  // hands over permanently on the first pointer press, never loops under
  // prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => (value + 1) % STEPS.length), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <MarkdownRenderer key={step} content={STEPS[step]} />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        blocks: {step === 0 ? "heading + paragraph" : step === 1 ? "+ list" : "+ code + link"}
      </span>
    </div>
  )
}
