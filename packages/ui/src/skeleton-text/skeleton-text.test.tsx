import { act, fireEvent, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SkeletonText } from "./skeleton-text"
import Example from "./examples/skeleton-text"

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

describe("skeleton-text", () => {
  it("renders one skeleton line per requested line and clamps invalid counts", () => {
    const { container, rerender } = render(<SkeletonText lines={3} />)
    const root = () => container.querySelector('[data-slot="skeleton-text"]')
    expect(root()?.getAttribute("data-lines")).toBe("3")
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBe(3)
    rerender(<SkeletonText lines={-2} />)
    expect(root()?.getAttribute("data-lines")).toBe("0")
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBe(0)
  })

  it("living example autoplays the line count, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(root.getAttribute("data-lines")).toBe("4")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("data-lines")).toBe("2")

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-lines")).toBe("2")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 9 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-lines")).toBe("2")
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
      expect(root.getAttribute("data-lines")).toBe("4")
    } finally {
      restore()
    }
  })
})
