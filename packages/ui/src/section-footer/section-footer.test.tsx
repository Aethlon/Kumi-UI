import { cleanup, fireEvent, render, screen, act } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SectionFooter } from "./section-footer"
import { sectionFooterVariants } from "./section-footer.variants"
import Example from "./examples/section-footer"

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

describe("SectionFooter", () => {
  it("renders note, dotmatrix meta and actions inside a footer", () => {
    render(
      <SectionFooter
        note="Showing the 10 most recent runs."
        meta="SOURCE: RUNS API - 08:42"
        actions={<button type="button">View all</button>}
      />,
    )
    expect(screen.getByText("Showing the 10 most recent runs.")).toBeTruthy()
    expect(screen.getByText("SOURCE: RUNS API - 08:42").className).toContain("font-dotmatrix")
    expect(screen.getByRole("button", { name: "View all" })).toBeTruthy()
    expect(document.querySelector('[data-slot="section-footer"]')?.tagName).toBe("FOOTER")
  })

  it("renders the children slot below a separator", () => {
    render(
      <SectionFooter note="Notes">
        <a href="#method">Methodology</a>
      </SectionFooter>,
    )
    expect(screen.getByRole("link", { name: "Methodology" })).toBeTruthy()
    expect(document.querySelector('[data-slot="section-footer-separator"]')).toBeTruthy()
  })

  it("surfaces map to token classes", () => {
    expect(sectionFooterVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(sectionFooterVariants({ surface: "default" })).toContain("border-border/35")
    expect(sectionFooterVariants({ surface: "borderless" })).toContain("border-transparent")
  })

  it("interactive: action toggles saved state in the note", () => {
    function Demo() {
      const [saved, setSaved] = useState(false)
      return (
        <SectionFooter
          note={saved ? "Section saved." : "Unsaved changes"}
          actions={
            <button type="button" onClick={() => setSaved(true)}>
              Save section
            </button>
          }
        />
      )
    }
    render(<Demo />)
    expect(screen.getByText("Unsaved changes")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Save section" }))
    expect(screen.getByText("Section saved.")).toBeTruthy()
  })

  it("living example autoplays the save cycle, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(screen.getByText("You have unsaved changes in this section.")).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("Saving this section…")).toBeTruthy()

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Saving this section…")).toBeTruthy()

      fireEvent.pointerLeave(root)
      fireEvent.click(screen.getByRole("button", { name: "Save section" }))
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Section saved just now.")).toBeTruthy()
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
      expect(screen.getByText("You have unsaved changes in this section.")).toBeTruthy()
    } finally {
      restore()
    }
  })
})
