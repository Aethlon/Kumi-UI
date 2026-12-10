import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/separator"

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

describe("separator", () => {
  it("renders a horizontal separator with its telemetry reading", () => {
    render(<Example />)
    expect(screen.getByRole("separator").getAttribute("data-orientation")).toBe("horizontal")
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("STATE / ACTIVE")).toBeTruthy()
  })

  it("living example autoplays the reading, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(root.getAttribute("data-reading")).toBe("62")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("data-reading")).toBe("78")

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-reading")).toBe("78")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 7 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-reading")).toBe("78")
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
      expect(root.getAttribute("data-reading")).toBe("62")
    } finally {
      restore()
    }
  })
})
