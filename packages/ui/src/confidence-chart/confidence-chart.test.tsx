import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import "@testing-library/jest-dom/vitest"

import { ConfidenceChart } from "./confidence-chart"
import Example from "./examples/confidence-chart"

const DATA = [
  { label: "Run 1", mean: 0.81, lower: 0.76, upper: 0.86 },
  { label: "Run 4", mean: 0.69, lower: 0.56, upper: 0.82 },
  { label: "Run 5", mean: 0.88, lower: 0.84, upper: 0.92 },
]

describe("ConfidenceChart", () => {
  it("names the widest band in the header and summary", () => {
    const { container } = render(<ConfidenceChart data={DATA} unit="score" />)
    expect(container.textContent).toContain("WIDEST Run 4")
    expect(screen.getByRole("img", { name: /widest at Run 4/ })).toBeTruthy()
  })

  it("reads mean, interval and width for the focused point", () => {
    render(<ConfidenceChart data={DATA} />)
    fireEvent.focus(
      screen.getByRole("button", { name: /Run 4: mean 0\.7, interval 0\.6 to 0\.8/ }),
    )
    expect(screen.getByText(/MEAN 0\.7/)).toBeTruthy()
    expect(screen.getByText(/WIDTH 0\.3/)).toBeTruthy()
  })

  it("clears the readout on blur and restores the hint", () => {
    render(<ConfidenceChart data={DATA} />)
    const point = screen.getByRole("button", { name: /Run 5: mean/ })
    fireEvent.focus(point)
    expect(screen.getByText(/MEAN 0\.9/)).toBeTruthy()
    fireEvent.blur(point)
    expect(screen.queryByText(/MEAN 0\.9/)).toBeNull()
    expect(screen.getByText(/Hover or focus a point/)).toBeTruthy()
  })

  it("shows the empty label with no data", () => {
    render(<ConfidenceChart data={[]} />)
    expect(screen.getByText("No data to plot yet.")).toBeTruthy()
  })

  it("example renders the band legend", () => {
    render(<Example />)
    expect(screen.getByText("Confidence band")).toBeTruthy()
  })
})
