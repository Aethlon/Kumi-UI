import * as React from "react"

import { ScrollSpy } from "@/components/ui/scroll-spy"

const SECTIONS = [
  { id: "ss-overview", label: "Overview" },
  { id: "ss-install", label: "Install" },
  { id: "ss-usage", label: "Usage" },
  { id: "ss-theming", label: "Theming" },
]

export default function ScrollSpyDemo() {
  const containerRef = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-full max-w-md items-start gap-6">
      <ScrollSpy
        sections={SECTIONS}
        containerRef={containerRef}
        className="shrink-0 pt-1"
      />
      <div
        ref={containerRef}
        className="h-56 min-w-0 flex-1 overflow-y-auto rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]"
      >
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-2 pb-16">
            <h3 className="pb-2 text-sm font-semibold text-foreground">
              {section.label}
            </h3>
            <p className="text-sm font-normal text-muted-foreground">
              Scroll this panel and the rail tracks the section in view. Click an
              entry to jump straight to it.
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}
