import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SparkArea } from "./spark-area"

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
    render(<SparkArea data={[2, 5, 4, 8]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    fireEvent.focus(screen.getByRole("button", { name: "Tue: 5" }))
    expect(screen.getByText("Tue: 5")).toBeTruthy()
  })

  it("renders an empty state with no data", () => {
    render(<SparkArea data={[]} />)
    expect(screen.getByText("No data.")).toBeTruthy()
  })
})
