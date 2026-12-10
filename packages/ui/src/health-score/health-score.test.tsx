import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HealthScore } from "./health-score"
import { HealthScoreExample } from "./examples/health-score"

describe("HealthScore", () => {
  it("renders its label and exposes meter values", () => {
    render(<HealthScore label="System health" score={84} breakdown={[{ label: "Latency", score: 78 }]} />)
    expect(screen.getByText("System health")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("84")
    expect(meter.getAttribute("aria-valuemax")).toBe("100")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("System health")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<HealthScore label="System health" score={84} breakdown={[{ label: "Latency", score: 78 }]} />)
    expect(container.querySelector('[data-slot="health-score"]')).toBeTruthy()
  })

  it("derives grade B at 84 and renders breakdown rows", () => {
    render(<HealthScore label="System health" score={84} breakdown={[{ label: "Latency", score: 78 }]} />)
    expect(screen.getByText("GRADE B")).toBeTruthy()
    expect(screen.getByText("Latency")).toBeTruthy()
    expect(screen.getByText("78")).toBeTruthy()
  })

  it("grades F and turns rose at very low scores", () => {
    const { container } = render(<HealthScore label="System health" score={22} />)
    expect(container.querySelector('[data-slot="health-score"]')?.getAttribute("data-grade")).toBe("F")
    expect(container.querySelector('[data-slot="health-score"]')?.getAttribute("data-tone")).toBe("rose")
  })

  it("updates the meter from the interactive example", () => {
    render(<HealthScoreExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
