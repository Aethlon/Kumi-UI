import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SparkArea } from "./spark-area"
import Example from "./examples/spark-area"

describe("SparkArea", () => {
  it("renders a focusable point per value and a last-value readout", () => {
    const { container } = render(
      <SparkArea data={[2, 5, 4, 8]} labels={["Mon", "Tue", "Wed", "Thu"]} />,
    )
    expect(container.querySelectorAll("[data-point]").length).toBe(4)
    expect(screen.getByText("Last 8")).toBeTruthy()
    expect(container.querySelector("path")).toBeTruthy()
  })

  it("shows the focused point in the readout", () => {
    const { container } = render(<SparkArea data={[2, 5, 4, 8]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    const point = screen.getByRole("button", { name: "Tue: 5" })
    expect(point.className).toContain("size-11")
    expect(point.className).toContain("active:scale-95")
    fireEvent.focus(point)
    expect(screen.getByText("Tue: 5")).toBeTruthy()
    expect(container.querySelector('[data-slot="spark-area"]')?.getAttribute("data-active-index")).toBe("1")
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("class")).toContain("duration-300")
    expect(svg?.getAttribute("class")).toContain("motion-reduce:opacity-100")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Last 95")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state with no data", () => {
    render(<SparkArea data={[]} />)
    expect(screen.getByText("No data.")).toBeTruthy()
  })
})
