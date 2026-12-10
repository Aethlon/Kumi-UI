import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FrameSection } from "./frame-section"
import { frameSectionVariants } from "./frame-section.variants"
import Example from "./examples/frame-section"

/* jsdom's setup reports prefers-reduced-motion as matching; opt this file into
   "motion allowed" only for the autoplay assertion, then restore. */
function allowMotion() {
  const original = window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
  return () =>
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: original,
    })
}

afterEach(() => {
  vi.useRealTimers()
})

describe("FrameSection", () => {
  it("renders a section with title, meta, actions and body slots", () => {
    const { container } = render(
      <FrameSection
        title="Runs"
        description="Recent executions"
        meta="12 today"
        actions={<button type="button">Toggle</button>}
      >
        <p>section body</p>
      </FrameSection>,
    )

    const root = container.querySelector('[data-slot="frame-section"]')
    expect(root?.tagName).toBe("SECTION")
    expect(root?.getAttribute("data-density")).toBe("comfortable")
    expect(screen.getByText("Runs")).toBeTruthy()
    expect(screen.getByText("Recent executions")).toBeTruthy()
    expect(screen.getByText("12 today")).toBeTruthy()
    expect(screen.getByText("section body")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-section-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-section-body"]')).toBeTruthy()
  })

  it("renders bare content without a header row", () => {
    const { container } = render(<FrameSection>bare</FrameSection>)

    expect(screen.getByText("bare")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-section-header"]')).toBeNull()
  })

  it("re-mounts the meta cell so a changed value can tween in", () => {
    const { container, rerender } = render(<FrameSection meta="12 today" />)
    const first = container.querySelector('[data-slot="frame-section-meta"]')
    expect(first?.className).toContain("motion-safe:[animation:s02-item-in_200ms")
    rerender(<FrameSection meta="collapsed" />)
    expect(container.querySelector('[data-slot="frame-section-meta"]')).not.toBe(first)
  })

  it("exposes token-only variant maps", () => {
    expect(frameSectionVariants({ variant: "divided" })).toContain("border-border/35")
    expect(frameSectionVariants({ density: "flush" })).toContain("p-0")
    expect(frameSectionVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("FrameSectionExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="frame-section-reveal"]')?.getAttribute("data-state"),
    ).toBe("open")
  })

  it("autoplays the collapse and hands over to the section action", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const reveal = () => container.querySelector('[data-slot="frame-section-reveal"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")

      act(() => vi.advanceTimersByTime(2600))
      expect(reveal()?.getAttribute("data-state")).toBe("closed")
      expect(reveal()?.className).toContain("grid-rows-[0fr]")
      expect(screen.getByText("Runs collapsed")).toBeTruthy()

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      fireEvent.click(screen.getByRole("button", { name: "Expand runs section" }))
      expect(reveal()?.getAttribute("data-state")).toBe("open")

      act(() => vi.advanceTimersByTime(5200))
      expect(reveal()?.getAttribute("data-state")).toBe("open")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
