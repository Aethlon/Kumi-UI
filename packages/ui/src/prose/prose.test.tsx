import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Prose } from "./prose"
import Example from "./examples/prose"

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

describe("Prose", () => {
  it("styles markdown-ish children inside the scope", () => {
    const { container } = render(
      <Prose>
        <h2>Heading</h2>
        <p>
          Paragraph with <code>code</code>
        </p>
      </Prose>,
    )
    const scope = container.querySelector('[data-slot="prose"]') as HTMLElement
    expect(scope).toBeTruthy()
    expect(scope.className).toContain("[&_p]:text-muted-foreground")
    expect(scope.getAttribute("data-size")).toBe("default")
    expect(screen.getByText("Heading")).toBeTruthy()
  })

  it("living example autoplays the type size, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      const scope = () => container.querySelector('[data-slot="prose"]')
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(scope()?.getAttribute("data-size")).toBe("default")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(scope()?.getAttribute("data-size")).toBe("sm")

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(scope()?.getAttribute("data-size")).toBe("sm")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 6 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(scope()?.getAttribute("data-size")).toBe("sm")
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
        container.querySelector('[data-slot="prose"]')?.getAttribute("data-size"),
      ).toBe("default")
    } finally {
      restore()
    }
  })
})
