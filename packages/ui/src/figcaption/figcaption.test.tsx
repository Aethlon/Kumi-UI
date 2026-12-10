import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Figcaption } from "./figcaption"
import Example from "./examples/figcaption"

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

describe("Figcaption", () => {
  it("renders a semantic figcaption element", () => {
    const { container } = render(<Figcaption>Returns by quarter.</Figcaption>)
    const el = container.querySelector('[data-slot="figcaption"]') as HTMLElement
    expect(el.tagName).toBe("FIGCAPTION")
    expect(screen.getByText("Returns by quarter.")).toBeTruthy()
  })

  it("centres the caption with align=center and exposes it as state", () => {
    const { container } = render(<Figcaption align="center">centred caption</Figcaption>)
    const el = container.querySelector('[data-slot="figcaption"]') as HTMLElement
    expect(el.className).toContain("justify-center")
    expect(el.className).toContain("text-center")
    expect(el.getAttribute("data-align")).toBe("center")
    expect(el.getAttribute("data-variant")).toBe("default")
  })

  it("animates its colour and settle with a reduced-motion fallback", () => {
    const { container } = render(<Figcaption>motion caption</Figcaption>)
    const el = container.querySelector('[data-slot="figcaption"]') as HTMLElement
    expect(el.className).toContain("motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]")
    expect(el.className).toContain("motion-reduce:transition-none")
  })
})

describe("FigcaptionExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="figcaption"]')?.getAttribute("data-align"),
    ).toBe("start")
  })

  it("autoplays alignment, pauses on hover and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const caption = () => container.querySelector('[data-slot="figcaption"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(caption()?.getAttribute("data-align")).toBe("start")

      act(() => vi.advanceTimersByTime(2600))
      expect(caption()?.getAttribute("data-align")).toBe("center")

      fireEvent.mouseEnter(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("paused")
      act(() => vi.advanceTimersByTime(5200))
      expect(caption()?.getAttribute("data-align")).toBe("center")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      fireEvent.mouseLeave(stage)
      act(() => vi.advanceTimersByTime(5200))
      expect(caption()?.getAttribute("data-align")).toBe("center")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
