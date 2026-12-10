import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Figure } from "./figure"
import Example from "./examples/figure"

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

describe("Figure", () => {
  it("renders a semantic figure element with its content", () => {
    const { container } = render(<Figure>chart body</Figure>)
    const el = container.querySelector('[data-slot="figure"]') as HTMLElement
    expect(el.tagName).toBe("FIGURE")
    expect(screen.getByText("chart body")).toBeTruthy()
    expect(el.getAttribute("data-variant")).toBe("default")
    expect(el.getAttribute("data-align")).toBe("start")
  })

  it("applies framed chrome and centre alignment", () => {
    const { container } = render(
      <Figure variant="framed" align="center">
        centred chart
      </Figure>,
    )
    const el = container.querySelector('[data-slot="figure"]') as HTMLElement
    expect(el.className).toContain("border-border/35")
    expect(el.className).toContain("mx-auto")
    expect(el.className).toContain("text-center")
    expect(el.getAttribute("data-align")).toBe("center")
  })
})

describe("FigureExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="figure"]')?.getAttribute("data-align")).toBe(
      "start",
    )
  })

  it("autoplays variant and alignment, then hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const figure = () => container.querySelector('[data-slot="figure"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(figure()?.getAttribute("data-variant")).toBe("framed")

      act(() => vi.advanceTimersByTime(2600))
      expect(figure()?.getAttribute("data-align")).toBe("center")
      act(() => vi.advanceTimersByTime(2600))
      expect(figure()?.getAttribute("data-variant")).toBe("default")
      expect(figure()?.getAttribute("data-align")).toBe("end")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(figure()?.getAttribute("data-align")).toBe("end")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
