import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BarChart } from "./bar-chart"

const DATA = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 68 },
  { label: "Wed", value: 31 },
  { label: "Thu", value: 84 },
]

describe("BarChart", () => {
  it("renders one bar point per datum with an accessible chart label", () => {
    const { container } = render(<BarChart data={DATA} title="Runs per day" />)
    expect(container.querySelector('[data-slot="bar-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(screen.getByRole("img", { name: /Runs per day bar chart/ })).toBeTruthy()
    expect(screen.getByText("Mon: 42")).toBeTruthy()
  })

  it("highlights a bar on hover and on focus", () => {
    const { container } = render(<BarChart data={DATA} title="Runs per day" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[2])
    expect(container.querySelector('[data-slot="bar-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
    expect(screen.getByText(/Wed · 31/)).toBeTruthy()
    fireEvent.mouseLeave(points[2])
    fireEvent.focus(points[1])
    expect(container.querySelector('[data-slot="bar-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
  })

  it("highlights a bar from the legend with a 44px target", () => {
    const { container } = render(<BarChart data={DATA} title="Runs per day" />)
    const legend = container.querySelectorAll('[data-slot="bar-chart"] button')
    expect(legend[1].className).toContain("min-h-11")
    fireEvent.mouseEnter(legend[1])
    expect(container.querySelector('[data-slot="bar-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
    expect(legend[1].getAttribute("aria-pressed")).toBe("true")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<BarChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
