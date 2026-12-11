import * as React from "react"

import { TemplateGallery, type TemplateGalleryTemplate } from "@kumi/ui/template-gallery"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const TEMPLATES: TemplateGalleryTemplate[] = [
  {
    id: "launch-poster",
    title: "Launch poster",
    category: "Poster",
    description: "A bold announcement layout with a hero headline and date block.",
    meta: "1200 × 1800",
    badgeLabel: "Popular",
  },
  {
    id: "event-poster",
    title: "Event poster",
    category: "Poster",
    description: "Line-up first, details second. Built for venues and feeds.",
    meta: "1080 × 1350",
  },
  {
    id: "social-announcement",
    title: "Product announcement",
    category: "Social",
    description: "One product, one promise, one call to action per frame.",
    meta: "4 frames",
    badgeLabel: "New",
  },
  {
    id: "social-story-set",
    title: "Story set",
    category: "Social",
    description: "A short vertical sequence for release day storytelling.",
    meta: "5 frames",
  },
  {
    id: "pitch-deck",
    title: "Pitch deck outline",
    category: "Slides",
    description: "Problem, proof, plan. Twelve slides with speaker notes.",
    meta: "12 slides",
  },
  {
    id: "workshop-slides",
    title: "Workshop slides",
    category: "Slides",
    description: "Exercise-first slides with timed discussion prompts.",
    meta: "18 slides",
  },
  {
    id: "research-brief",
    title: "Research brief",
    category: "Document",
    description: "Findings up front, method and sources in the appendix.",
    meta: "PDF · DOCX",
  },
  {
    id: "quarterly-report",
    title: "Quarterly report",
    category: "Document",
    description: "Metrics, narrative, and next-quarter commitments in one pass.",
    meta: "PDF · PAGES",
    badgeLabel: "Popular",
  },
]

const STAGES = [
  { category: "All", selectedId: "launch-poster" },
  { category: "Social", selectedId: "social-announcement" },
  { category: "Slides", selectedId: "pitch-deck" },
  { category: "Poster", selectedId: "event-poster" },
] as const

export default function TemplateGalleryDemo() {
  const [, setStage] = React.useState(0)
  const [category, setCategory] = React.useState<string>(STAGES[0].category)
  const [selectedId, setSelectedId] = React.useState<string | undefined>(STAGES[0].selectedId)
  const loop = useLivingLoop(() => {
    setStage((value) => {
      const nextStage = STAGES[(value + 1) % STAGES.length] ?? STAGES[0]
      setCategory(nextStage.category)
      setSelectedId(nextStage.selectedId)
      return (value + 1) % STAGES.length
    })
  })
  const selected = TEMPLATES.find((template) => template.id === selectedId)

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-3xl flex-col gap-2">
      <TemplateGallery
        templates={TEMPLATES}
        category={category}
        onCategoryChange={setCategory}
        selectedId={selectedId}
        onSelectedIdChange={setSelectedId}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {selected ? `SELECTED — ${selected.title.toUpperCase()} · ${selected.category.toUpperCase()}` : "NO SELECTION"}
      </p>
    </div>
  )
}

export { TemplateGalleryDemo as TemplateGalleryExample }
