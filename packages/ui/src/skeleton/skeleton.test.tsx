import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Skeleton } from "./skeleton"
import Example from "./examples/skeleton"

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

describe("skeleton", () => {
  it("is decorative by default and can be labelled by the consumer", () => {
    const { container, rerender } = render(<Skeleton />)
    expect(container.querySelector('[data-slot="skeleton"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    )
    rerender(<Skeleton aria-hidden={undefined} aria-label="Loading chart" />)
    expect(container.querySelector('[data-slot="skeleton"]')?.getAttribute("aria-label")).toBe(
      "Loading chart",
    )
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)
    expect(screen.getByText("Loading / media")).toBeTruthy()
  })

  it("living example autoplays the layout, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(root.getAttribute("data-layout")).toBe("media")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("data-layout")).toBe("rows")

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-layout")).toBe("rows")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 8 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-layout")).toBe("rows")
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
      expect(root.getAttribute("data-layout")).toBe("media")
    } finally {
      restore()
    }
  })
})
