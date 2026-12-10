import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FlipCard } from "./flip-card"
import Example from "./examples/flip-card"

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

function card() {
  return document.querySelector('[data-slot="flip-card"]') as HTMLElement
}

describe("FlipCard", () => {
  it("renders both faces and exposes the front state", () => {
    render(<FlipCard front={<p>Front face</p>} back={<p>Back face</p>} />)
    expect(screen.getByText("Front face")).toBeTruthy()
    expect(screen.getByText("Back face")).toBeTruthy()
    expect(card().getAttribute("data-state")).toBe("front")
    expect(card().getAttribute("aria-pressed")).toBe("false")
    expect(card().getAttribute("aria-label")).toContain("Showing front")
  })

  it("flips on Enter and Space and survives a re-flip", () => {
    render(<FlipCard front={<p>Front face</p>} back={<p>Back face</p>} />)
    fireEvent.keyDown(card(), { key: "Enter" })
    expect(card().getAttribute("data-state")).toBe("back")
    expect(card().getAttribute("aria-pressed")).toBe("true")
    fireEvent.keyDown(card(), { key: " " })
    expect(card().getAttribute("data-state")).toBe("front")
  })

  it("keeps a controlled card on its prop and reports the request", () => {
    const onFlippedChange = vi.fn()
    render(
      <FlipCard
        flipped={false}
        onFlippedChange={onFlippedChange}
        front={<p>Front face</p>}
        back={<p>Back face</p>}
      />,
    )
    fireEvent.keyDown(card(), { key: "Enter" })
    expect(onFlippedChange).toHaveBeenCalledWith(true)
    expect(card().getAttribute("data-state")).toBe("front")
  })

  it("gives press feedback with a reduced-motion fallback", () => {
    render(<FlipCard front={<p>Front face</p>} back={<p>Back face</p>} />)
    expect(card().className).toContain("active:scale-[0.99]")
    expect(card().className).toContain("motion-reduce:active:scale-100")
    expect(card().className).toContain("focus-visible:ring-ring/50")
  })
})

describe("FlipCardExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(card().getAttribute("data-state")).toBe("front")
  })

  it("autoplays the flip, pauses on hover and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(card().getAttribute("data-state")).toBe("front")

      act(() => vi.advanceTimersByTime(2600))
      expect(card().getAttribute("data-state")).toBe("back")

      fireEvent.mouseEnter(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("paused")
      act(() => vi.advanceTimersByTime(5200))
      expect(card().getAttribute("data-state")).toBe("back")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(card().getAttribute("data-state")).toBe("back")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
