import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SparkDonut } from "./spark-donut"
import Example from "./examples/spark-donut"

const segments = [
  { label: "Passed", value: 80, tone: "emerald" as const },
  { label: "Failed", value: 20, tone: "rose" as const },
]

describe("SparkDonut", () => {
  it("renders one arc per segment with a total in the centre", () => {
    const { container } = render(<SparkDonut segments={segments} />)
    expect(container.querySelectorAll("[data-segment]").length).toBe(2)
    // Centre total (80 + 20)
    expect(screen.getByText("100")).toBeTruthy()
  })

  it("shows the focused segment in the centre readout", () => {
    const { container } = render(<SparkDonut segments={segments} />)
    const failed = container.querySelector('[data-segment="Failed"]')
    expect(failed).toBeTruthy()
    fireEvent.focus(failed as Element)
    expect(screen.getByText("Failed · 20%")).toBeTruthy()
  })

  it("renders legend buttons when showLegend is set", () => {
    render(<SparkDonut segments={segments} showLegend />)
    const legend = screen.getByRole("button", { name: /Passed/ })
    expect(legend.className).toContain("min-h-11")
    expect(legend.className).toContain("active:scale-[0.98]")
    fireEvent.click(legend)
    expect(screen.getByText("Passed · 80%")).toBeTruthy()
  })

  it("activates an arc on click and reports the active label", () => {
    const { container } = render(<SparkDonut segments={segments} />)
    const arc = container.querySelector('[data-segment="Failed"]')
    fireEvent.click(arc as Element)
    expect(container.querySelector('[data-slot="spark-donut"]')?.getAttribute("data-active-label")).toBe("Failed")
    const svg = container.querySelector("svg")
    expect(svg?.getAttribute("class")).toContain("duration-300")
    expect(svg?.getAttribute("class")).toContain("motion-reduce:opacity-100")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("900")).toBeTruthy()
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state with no segments", () => {
    render(<SparkDonut segments={[]} />)
    expect(screen.getByText("No data.")).toBeTruthy()
  })
})
