import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HeroBand } from "./hero-band"
import Example from "./examples/hero-band"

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

describe("HeroBand", () => {
  it("renders the example headline with its accent word", () => {
    const { container } = render(<Example />)
    const band = container.querySelector('[data-slot="hero-band"]')
    expect(band?.getAttribute("data-align")).toBe("left")
    const heading = screen.getByRole("heading", { name: /Calm surfaces for loud systems/ })
    expect(heading.tagName).toBe("H1")
    expect(screen.getByText(/loud systems/)).toBeTruthy()
    expect(screen.getByText(/Kumi \/ Core/i)).toBeTruthy()
    expect(container.querySelector('[data-slot="hero-band-media"]')?.textContent).toContain("LIVE")
  })

  it("stages the copy in reading order with a reduced-motion fallback", () => {
    const { container } = render(<HeroBand title="Stage" description="Staged copy" />)
    const heading = screen.getByRole("heading", { name: "Stage" })
    const copy = screen.getByText("Staged copy")
    expect(heading.className).toContain("motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]")
    expect(heading.style.animationDelay).toBe("60ms")
    expect(copy.style.animationDelay).toBe("120ms")
    expect(container.querySelector('[data-slot="hero-band"]')?.getAttribute("data-variant")).toBe(
      "default",
    )
  })

  it("responds to the primary action", () => {
    render(<Example />)
    fireEvent.pointerDown(document.querySelector("[data-autoplay]") as HTMLElement)
    fireEvent.click(screen.getByRole("button", { name: /Start exploring/ }))
    expect(screen.getByRole("button", { name: /Exploring/ })).toBeTruthy()
  })

  it("supports an h2 heading level", () => {
    render(<HeroBand headingLevel={2} title="Section hero" />)
    expect(screen.getByRole("heading", { name: "Section hero", level: 2 })).toBeTruthy()
  })

  it("stays flat: no gradient utilities on the band", () => {
    const { container } = render(<HeroBand title="Flat" />)
    const band = container.querySelector('[data-slot="hero-band"]')
    expect(band?.className).not.toContain("gradient")
  })
})

describe("HeroBandExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })

  it("autoplays alignment and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const band = () => container.querySelector('[data-slot="hero-band"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(band()?.getAttribute("data-align")).toBe("left")

      act(() => vi.advanceTimersByTime(2600))
      expect(band()?.getAttribute("data-align")).toBe("center")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(band()?.getAttribute("data-align")).toBe("center")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
