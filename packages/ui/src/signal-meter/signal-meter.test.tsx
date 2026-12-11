import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SignalMeter } from "./signal-meter"
import Example from "./examples/signal-meter"

describe("SignalMeter", () => {
  it("exposes meter ARIA with the strength descriptor", () => {
    const { container } = render(<SignalMeter value={68} segments={4} label="Link signal" />)
    expect(container.querySelector('[data-slot="signal-meter"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Link signal" })
    expect(meter).toHaveAttribute("aria-valuenow", "68")
    expect(meter).toHaveAttribute("aria-valuetext", "Good, 68%")
    // 68% of 4 bars rounds to 3 filled.
    expect(container.querySelectorAll("[data-filled='true']").length).toBe(3)
    expect(screen.getByText("Good")).toBeTruthy()
    const root = container.querySelector('[data-slot="signal-meter"]')
    expect(root?.getAttribute("data-strength")).toBe("Good")
    expect(root?.getAttribute("data-filled-count")).toBe("3")
    const second = container.querySelector('[data-segment="1"]') as HTMLElement
    expect(second?.style.transitionDelay).toBe("40ms")
    expect(second?.className).toContain("duration-300")
  })

  it("reports no signal at zero", () => {
    render(<SignalMeter value={0} label="Link" />)
    expect(screen.getByRole("meter", { name: "Link" })).toHaveAttribute("aria-valuetext", "No signal, 0%")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("meter", { name: "Link signal" })).toHaveAttribute("aria-valuenow", "68")
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("meter", { name: "Link signal" })).toHaveAttribute("aria-valuenow", "68")
  })
})
