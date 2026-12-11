import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AreaChart } from "./area-chart"

const DATA = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 19 },
  { label: "Mar", value: 15 },
  { label: "Apr", value: 26 },
]

describe("AreaChart", () => {
  it("renders one point per datum with a connecting path", () => {
    const { container } = render(<AreaChart data={DATA} title="Runs by month" />)
    expect(container.querySelector('[data-slot="area-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(container.querySelector("path")).toBeTruthy()
    expect(screen.getByRole("img", { name: /Runs by month area chart/ })).toBeTruthy()
    expect(screen.getByText("Mar: 15")).toBeTruthy()
  })

  it("highlights a point on hover and on focus", () => {
    const { container } = render(<AreaChart data={DATA} title="Runs by month" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[3])
    expect(container.querySelector('[data-slot="area-chart"]')?.getAttribute("data-highlighted-index")).toBe("3")
    expect(screen.getByText(/Apr · 26/)).toBeTruthy()
    fireEvent.mouseLeave(points[3])
    fireEvent.focus(points[0])
    expect(container.querySelector('[data-slot="area-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
  })

  it("highlights a point from the legend with a 44px target", () => {
    const { container } = render(<AreaChart data={DATA} title="Runs by month" />)
    const legend = container.querySelectorAll('[data-slot="area-chart"] button')
    expect(legend[2].className).toContain("min-h-11")
    fireEvent.mouseEnter(legend[2])
    expect(container.querySelector('[data-slot="area-chart"]')?.getAttribute("data-highlighted-index")).toBe("2")
    expect(legend[2].getAttribute("aria-pressed")).toBe("true")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<AreaChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
