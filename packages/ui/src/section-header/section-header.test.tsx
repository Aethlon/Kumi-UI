import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SectionHeader } from "./section-header"
import { sectionHeaderVariants } from "./section-header.variants"
import Example from "./examples/section-header"

/* jsdom has no real media query list; this stub lets a test choose whether the
   user prefers reduced motion while autoplay is exercised. */
function mockReducedMotion(reduced: boolean) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("SectionHeader", () => {
  it("renders an h2 by default with eyebrow, description, meta and actions", () => {
    render(
      <SectionHeader
        eyebrow="Activity"
        title="Recent runs"
        description="The last seven days."
        meta="42 RUNS - UPDATED 08:42"
        actions={<button type="button">View all</button>}
      />,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Recent runs" })).toBeTruthy()
    expect(screen.getByText("Activity")).toBeTruthy()
    expect(screen.getByText("The last seven days.")).toBeTruthy()
    expect(screen.getByText("42 RUNS - UPDATED 08:42")).toBeTruthy()
    expect(screen.getByRole("button", { name: "View all" })).toBeTruthy()
  })

  it("honours headingLevel 3 and size", () => {
    render(
      <SectionHeader headingLevel={3} size="lg" title="Nested section" />,
    )
    const heading = screen.getByRole("heading", { level: 3, name: "Nested section" })
    expect(heading.className).toContain("text-2xl")
  })

  it("renders children slot", () => {
    render(
      <SectionHeader title="Usage">
        <div>Filters</div>
      </SectionHeader>,
    )
    expect(screen.getByText("Filters")).toBeTruthy()
    expect(document.querySelector('[data-slot="section-header-content"]')).toBeTruthy()
  })

  it("surfaces map to token classes", () => {
    expect(sectionHeaderVariants({ surface: "card" })).toContain("border-border/35")
    expect(sectionHeaderVariants({ surface: "card" })).toContain("bg-card")
    expect(sectionHeaderVariants({ surface: "muted" })).toContain("bg-muted/50")
  })

  it("living example autoplays the status, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      const pill = () => container.querySelector('[data-slot="section-header-status"]')
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(pill()?.getAttribute("data-phase")).toBe("running")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(pill()?.getAttribute("data-phase")).toBe("done")
      expect(screen.getByText("43 RUNS - UPDATED 08:42")).toBeTruthy()

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(pill()?.getAttribute("data-phase")).toBe("done")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 4 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(pill()?.getAttribute("data-phase")).toBe("done")
    } finally {
      restore()
    }
  })

  it("living example stays static under reduced motion", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(true)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("reduced")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(
        container
          .querySelector('[data-slot="section-header-status"]')
          ?.getAttribute("data-phase"),
      ).toBe("running")
    } finally {
      restore()
    }
  })
})
