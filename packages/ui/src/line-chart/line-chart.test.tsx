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
  })

  it("highlights a point on hover and on focus", () => {
    const { container } = render(<LineChart data={DATA} title="Runs by month" />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[3])
    expect(container.querySelector('[data-slot="line-chart"]')?.getAttribute("data-highlighted-index")).toBe("3")
    expect(screen.getByText(/Apr · 26/)).toBeTruthy()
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
