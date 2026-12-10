import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RegionLandmark } from "./region-landmark"
import Example from "./examples/region-landmark"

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
  vi.useRealTimers()
})

describe("RegionLandmark", () => {
  it("renders a labelled section in the example", () => {
    const { container } = render(<Example />)
    const region = container.querySelector('[data-slot="region-landmark"]')
    expect(region?.tagName).toBe("SECTION")
    expect(region?.getAttribute("data-as")).toBe("section")
    const heading = screen.getByRole("heading", { name: "Workspace overview" })
    expect(region?.getAttribute("aria-labelledby")).toBe(heading.id)
  })

  it("uses aria-label when no title is given", () => {
    const { container } = render(<RegionLandmark as="aside" label="Related">Aside body</RegionLandmark>)
    const region = container.querySelector('[data-slot="region-landmark"]')
    expect(region?.tagName).toBe("ASIDE")
    expect(region?.getAttribute("aria-label")).toBe("Related")
    expect(screen.getByText("Aside body")).toBeTruthy()
  })

  it("renders an h3 when headingLevel is 3", () => {
    render(
      <RegionLandmark title="Deep heading" headingLevel={3}>
        Body
      </RegionLandmark>,
    )
    expect(screen.getByRole("heading", { name: "Deep heading", level: 3 })).toBeTruthy()
  })

  it("living example autoplays the landmark element, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(root.getAttribute("data-element")).toBe("section")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("data-element")).toBe("article")
      expect(container.querySelector('[data-slot="region-landmark"]')?.tagName).toBe("ARTICLE")

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-element")).toBe("article")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 5 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-element")).toBe("article")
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
      expect(root.getAttribute("data-element")).toBe("section")
    } finally {
      restore()
    }
  })
})
