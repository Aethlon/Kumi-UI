import { useState } from "react"

import { TemplateGallery, type TemplateGalleryTemplate } from "@kumi/ui/template-gallery"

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

export default function TemplateGalleryDemo() {
  const [selected, setSelected] = useState<TemplateGalleryTemplate | undefined>(TEMPLATES[0])

  return (
    <div className="flex w-full min-w-0 max-w-3xl flex-col gap-2">
      <TemplateGallery
        templates={TEMPLATES}
        defaultSelectedId={TEMPLATES[0]?.id}
        onTemplateSelect={setSelected}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {selected ? `SELECTED — ${selected.title.toUpperCase()} · ${selected.category.toUpperCase()}` : "NO SELECTION"}
      </p>
    </div>
  )
}

export { TemplateGalleryDemo as TemplateGalleryExample }
