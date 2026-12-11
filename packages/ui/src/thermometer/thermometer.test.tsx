import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Thermometer } from "./thermometer"
import Example from "./examples/thermometer"


/* jsdom's setup reports reduced motion; these tests exercise the live loop. */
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
    Object.defineProperty(window, "matchMedia", { configurable: true, writable: true, value: original })
}
describe("Thermometer", () => {
  it("exposes meter ARIA in real units and fills by range", () => {
    const { container } = render(<Thermometer value={20} min={-10} max={50} label="Ambient" />)
    expect(container.querySelector('[data-slot="thermometer"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Ambient" })
    expect(meter).toHaveAttribute("aria-valuenow", "20")
    expect(meter).toHaveAttribute("aria-valuemin", "-10")
    expect(meter).toHaveAttribute("aria-valuemax", "50")
    expect(meter).toHaveAttribute("aria-valuetext", "20°C")
    // 20 is halfway between -10 and 50.
    expect(container.querySelector("[data-thermometer-tube] > div")).toHaveAttribute("style", expect.stringContaining("height: 50%"))
  })

  it("clamps and escalates the auto tone when hot, with the tone word printed", () => {
    render(<Thermometer value={99} label="Ambient" />)
    const meter = screen.getByRole("meter", { name: "Ambient" })
    expect(meter).toHaveAttribute("aria-valuenow", "50")
    expect(meter).toHaveAttribute("data-tone", "rose")
    expect(screen.getByText("Hot")).toBeTruthy()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("example autoplay cycles stages, pauses on hover, and hands over on press", () => {
    vi.useFakeTimers()
    const restoreMotion = allowMotion()
    const { container } = render(<Example />)
    const meter = () => screen.getByRole("meter", { name: "Ambient" })
    const loop = container.querySelector("[data-autoplay]")
    expect(loop?.getAttribute("data-autoplay")).toBe("on")
    expect(meter()).toHaveAttribute("aria-valuenow", "18")

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(meter()).toHaveAttribute("aria-valuenow", "24")

    if (loop) fireEvent.mouseEnter(loop)
    expect(loop?.getAttribute("data-autoplay")).toBe("paused")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(meter()).toHaveAttribute("aria-valuenow", "24")

    if (loop) fireEvent.pointerDown(loop)
    expect(loop?.getAttribute("data-autoplay")).toBe("handed-over")
    restoreMotion()
  })
})
