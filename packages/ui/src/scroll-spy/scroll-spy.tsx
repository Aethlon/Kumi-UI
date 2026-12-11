/* oxlint-disable react/only-export-components -- useScrollSpy is part of the documented public API alongside ScrollSpy */
import * as React from "react"

import { cn } from "@kumi/utils"

export interface ScrollSpySection {
  id: string
  label: string
}

/*
 * useScrollSpy — tracks which section is currently in view.
 * An IntersectionObserver with a -40% top/bottom root margin
 * watches the section elements (by id, inside containerRef when
 * given, else the document). Missing elements are skipped.
 */
function useScrollSpy(
  sections: readonly ScrollSpySection[],
  containerRef?: React.RefObject<HTMLElement | null>,
): string | undefined {
  const idsKey = sections.map((section) => section.id).join(",")

  const [activeId, setActiveId] = React.useState<string | undefined>(
    sections[0]?.id,
  )

  React.useEffect(() => {
    const root = containerRef?.current ?? null
    const elements = idsKey
      .split(",")
      .filter(Boolean)
      .map((id) =>
        root
          ? (root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ??
            document.getElementById(id))
          : document.getElementById(id),
      )
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { root, rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    )

    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
    // containerRef identity is stable; idsKey captures section changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey])

  return activeId
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/*
 * ScrollSpy — vertical "on this page" nav bound to section ids.
 * The active entry gets a brand bar; clicking an entry smooth-
 * scrolls to its section (instant under prefers-reduced-motion).
 */
function ScrollSpy({
  sections,
  containerRef,
  className,
  label = "On this page",
}: {
  sections: readonly ScrollSpySection[]
  containerRef?: React.RefObject<HTMLElement | null>
  className?: string
  label?: string
}) {
  const activeId = useScrollSpy(sections, containerRef)

  function scrollTo(id: string) {
    const root = containerRef?.current
    const inContainer = root
      ? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
      : null
    const element = inContainer ?? document.getElementById(id)
    element?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    })
  }

  return (
    <nav
      data-slot="scroll-spy"
      aria-label={label}
      className={cn("flex w-fit flex-col gap-0.5", className)}
    >
      {sections.map((section) => {
        const active = section.id === activeId
        return (
          <button
            key={section.id}
            type="button"
            aria-current={active ? "true" : undefined}
            onClick={() => scrollTo(section.id)}
            data-active={active || undefined}
            className={cn(
              "relative flex min-h-11 items-center gap-2.5 rounded-md py-1.5 pr-3 pl-3 text-left text-sm font-normal transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
              active
                ? "bg-accent/50 text-foreground"
                : "text-muted-foreground",
            )}
          >
            <span
              aria-hidden
              data-state={active ? "active" : "inactive"}
              className={cn(
                "absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                active
                  ? "translate-y-[-50%] scale-y-100 bg-brand opacity-100"
                  : "translate-y-[-50%] scale-y-50 bg-brand opacity-0",
              )}
            />
            {section.label}
          </button>
        )
      })}
    </nav>
  )
}

export { ScrollSpy, useScrollSpy }
