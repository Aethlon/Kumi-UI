import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FrameBody } from "./frame-body"
import { frameBodyVariants } from "./frame-body.variants"
import Example from "./examples/frame-body"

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

describe("FrameBody", () => {
  it("renders children in the frame-body slot with state attributes", () => {
    const { container } = render(<FrameBody>body copy</FrameBody>)
    const root = container.querySelector('[data-slot="frame-body"]')

    expect(screen.getByText("body copy")).toBeTruthy()
    expect(root?.getAttribute("data-density")).toBe("comfortable")
    expect(root?.getAttribute("data-variant")).toBe("default")
  })

  it("marks scroll mode with data-scroll, a keyboard stop and contained overscroll", () => {
    const { container } = render(<FrameBody scroll>scrolling copy</FrameBody>)
    const root = container.querySelector('[data-slot="frame-body"]') as HTMLElement

    expect(root.getAttribute("data-scroll")).toBe("true")
    expect(root.className).toContain("overflow-y-auto")
    expect(root.className).toContain("overscroll-contain")
    expect(root.className).toContain("focus-visible:ring-ring/50")
    expect(root.tabIndex).toBe(0)
  })

  it("stays out of the tab order when not scrolling", () => {
    const { container } = render(<FrameBody>quiet copy</FrameBody>)
    expect(container.querySelector('[data-slot="frame-body"]')?.getAttribute("tabindex")).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(frameBodyVariants({ density: "flush" })).toContain("p-0")
    expect(frameBodyVariants({ density: "compact" })).toContain("p-3")
    expect(frameBodyVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("FrameBodyExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="frame-body"]')?.getAttribute("data-density"),
    ).toBe("comfortable")
  })

  it("autoplays density and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const body = () => container.querySelector('[data-slot="frame-body"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")

      act(() => vi.advanceTimersByTime(2600))
      expect(body()?.getAttribute("data-density")).toBe("compact")
      act(() => vi.advanceTimersByTime(2600))
      expect(body()?.getAttribute("data-density")).toBe("flush")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(body()?.getAttribute("data-density")).toBe("flush")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
