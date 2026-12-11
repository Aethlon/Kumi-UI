import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScoreMeter } from "./score-meter"
import Example from "./examples/score-meter"

describe("ScoreMeter", () => {
  it("exposes meter ARIA with the grade in valuetext", () => {
    const { container } = render(<ScoreMeter value={72} label="Health score" segments={10} />)
    expect(container.querySelector('[data-slot="score-meter"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Health score" })
    expect(meter).toHaveAttribute("aria-valuenow", "72")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "72 of 100, Good")
    // 72% of 10 segments rounds to 7 filled.
    expect(container.querySelectorAll("[data-filled='true']").length).toBe(7)
    expect(screen.getByText("Good")).toBeTruthy()
    const root = container.querySelector('[data-slot="score-meter"]')
    expect(root?.getAttribute("data-grade")).toBe("Good")
    expect(root?.getAttribute("data-filled-count")).toBe("7")
    // Grade tone lives on the dot; the printed word stays foreground.
    const dot = container.querySelector("[data-grade-dot]")
    expect(dot?.getAttribute("class")).toContain("bg-brand")
    const second = container.querySelector('[data-segment="1"]') as HTMLElement
    expect(second?.style.transitionDelay).toBe("25ms")
    expect(second?.className).toContain("duration-300")
    expect(second?.className).toContain("motion-reduce:transition-none")
  })

  it("maps a custom range and clamps", () => {
    render(<ScoreMeter value={8} min={0} max={10} label="Rating" />)
    const meter = screen.getByRole("meter", { name: "Rating" })
    expect(meter).toHaveAttribute("aria-valuenow", "8")
    expect(meter).toHaveAttribute("aria-valuemax", "10")
    expect(meter).toHaveAttribute("aria-valuetext", "8 of 10, Strong")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("meter", { name: "Health score" })).toHaveAttribute("aria-valuenow", "72")
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("meter", { name: "Health score" })).toHaveAttribute("aria-valuenow", "72")
  })
})
