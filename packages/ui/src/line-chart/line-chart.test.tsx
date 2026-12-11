import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LineChart } from "./line-chart"

const DATA = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 19 },
  { label: "Mar", value: 15 },
  { label: "Apr", value: 26 },
]

describe("LineChart", () => {
  it("renders one point per datum with a connecting path", () => {
    const { container } = render(<LineChart data={DATA} title="Runs by month" />)
    expect(container.querySelector('[data-slot="line-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(container.querySelector("path")).toBeTruthy()
    expect(screen.getByRole("img", { name: /Runs by month line chart/ })).toBeTruthy()
    expect(screen.getByText("Mar: 15")).toBeTruthy()
    // The line draws once on mount (300ms dashoffset tween, instant when reduced).
    const root = container.querySelector('[data-slot="line-chart"]')
    expect(root?.getAttribute("data-mounted")).toBe("true")
    const path = container.querySelector("svg path")
    expect(path?.getAttribute("stroke-dashoffset")).toBe("0")
    expect(path?.getAttribute("pathLength")).toBe("1")
    // Legend buttons are 44px touch targets with a press state.
    const legendButton = container.querySelector('[aria-label="Line chart legend"] button') as HTMLElement
    expect(legendButton.className).toContain("min-h-11")
    expect(legendButton.className).toContain("active:scale-[0.98]")
    expect(legendButton.className).toContain("aria-pressed:bg-accent")
  })

  it("highlights a point on hover and on focus", () => {
    const { container } = render(<LineChart data={DATA} title="Runs by month" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[3])
    expect(container.querySelector('[data-slot="line-chart"]')?.getAttribute("data-highlighted-index")).toBe("3")
    expect(screen.getByText(/Apr · 26/)).toBeTruthy()
    expect(screen.getByText(/Apr · 26/).className).toContain("s02-pop-in")
    fireEvent.mouseLeave(points[3])
    fireEvent.focus(points[0])
    expect(container.querySelector('[data-slot="line-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<LineChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})

describe("LineChart example", () => {
  it("starts static under reduced motion and hands over on interaction", async () => {
    const { default: Example } = await import("./examples/line-chart")
    const { container } = render(<Example />)
    expect(screen.getByText("Agent runs")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.queryByRole("button", { name: "Monthly" })).toBeNull()
  })
})
