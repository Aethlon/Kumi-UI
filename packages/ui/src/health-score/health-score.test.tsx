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

  it("tracks a new score with grade, tone and meter values on rerender", () => {
    const { rerender, container } = render(
      <HealthScore label="System health" score={84} breakdown={[{ label: "Latency", score: 78 }]} />,
    )
    const bar = container.querySelector('[data-slot="health-score-breakdown-bar"]') as HTMLElement
    expect(bar.style.width).toBe("78%")

    rerender(<HealthScore label="System health" score={30} breakdown={[{ label: "Latency", score: 78 }]} />)
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("30")
    const slot = container.querySelector('[data-slot="health-score"]')
    expect(slot?.getAttribute("data-grade")).toBe("F")
    expect(slot?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("GRADE F")).toBeTruthy()
  })

  it("updates the meter from the living example and hands over on interaction", () => {
    const { container } = render(<HealthScoreExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("84")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
