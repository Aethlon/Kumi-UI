import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LevelMeter } from "./level-meter"
import Example from "./examples/level-meter"

describe("LevelMeter", () => {
  it("exposes meter ARIA and fills segments proportionally", () => {
    const { container } = render(<LevelMeter value={58} segments={12} label="Input level" />)
    expect(container.querySelector('[data-slot="level-meter"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Input level" })
    expect(meter).toHaveAttribute("aria-valuenow", "58")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "58% moderate level")
    expect(meter.getAttribute("data-band")).toBe("moderate")
    // 58% of 12 segments rounds to 7 filled.
    expect(container.querySelectorAll("[data-filled='true']").length).toBe(7)
    // Segments sweep in with a capped stagger; the percent restages on change.
    const lastSegment = container.querySelector('[data-segment="11"]') as HTMLElement
    expect(lastSegment.style.transitionDelay).toBe("160ms")
    expect(screen.getByText("58%").className).toContain("s02-pop-in")
  })

  it("clamps out-of-range values", () => {
    render(<LevelMeter value={-5} label="Quiet" />)
    expect(screen.getByRole("meter", { name: "Quiet" })).toHaveAttribute("aria-valuenow", "0")
  })

  it("bands loud values in words, not colour alone", () => {
    render(<LevelMeter value={92} label="Input level" />)
    const meter = screen.getByRole("meter", { name: "Input level" })
    expect(meter).toHaveAttribute("aria-valuetext", "92% loud level")
    expect(meter.getAttribute("data-band")).toBe("loud")
  })

  it("living example starts static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("meter", { name: "Input level" })).toHaveAttribute("aria-valuenow", "58")
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.queryByRole("button", { name: /increase level/i })).toBeNull()
  })
})
