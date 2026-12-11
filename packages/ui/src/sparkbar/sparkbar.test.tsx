import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Sparkbar } from "./sparkbar"
import Example from "./examples/sparkbar"

describe("Sparkbar", () => {
  it("renders one bar per value with a peak readout", () => {
    const { container } = render(<Sparkbar data={[3, 7, 5, 9]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    expect(container.querySelectorAll("[data-bar]").length).toBe(4)
    expect(screen.getByText("Peak 9")).toBeTruthy()
  })

  it("shows the hovered or focused bar in the readout", () => {
    const { container } = render(<Sparkbar data={[3, 7, 5, 9]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    const bar = container.querySelector('[data-bar="2"]')
    expect(bar).toBeTruthy()
    const barEl = bar as unknown as HTMLElement
    expect(barEl.style.transformOrigin).toBe("bottom")
    expect(["60ms", "0ms"]).toContain(barEl.style.transitionDelay)
    const second = container.querySelector('[data-bar="1"]') as unknown as HTMLElement
    // Mount stagger is capped at 210ms and only present before settling.
    expect(["30ms", "0ms"]).toContain(second.style.transitionDelay)
    expect(bar?.getAttribute("class")).toContain("duration-300")
    expect(bar?.getAttribute("class")).toContain("ease-[var(--ease-smooth)]")
    // One full-height touch slot per bar, and exactly one tab stop per bar.
    expect(container.querySelectorAll("[data-bar-hit]").length).toBe(4)
    expect(container.querySelectorAll("[data-bar][tabindex='0']").length).toBe(4)
    fireEvent.mouseEnter(bar as Element)
    expect(screen.getByText("Wed: 5")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkbar"]')?.getAttribute("data-active-index")).toBe("2")
    fireEvent.focus(bar as Element)
    expect(screen.getByText("Wed: 5")).toBeTruthy()
  })

  it("activates a bar from its touch slot", () => {
    const { container } = render(<Sparkbar data={[3, 7, 5, 9]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    const hit = container.querySelector('[data-bar-hit="0"]')
    fireEvent.pointerDown(hit as Element)
    expect(screen.getByText("Mon: 3")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkbar"]')?.getAttribute("data-active-index")).toBe("0")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Peak 27")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state with no data", () => {
    render(<Sparkbar data={[]} />)
    expect(screen.getByText("No data.")).toBeTruthy()
  })
})
