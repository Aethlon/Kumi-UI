import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ModelUsage } from "./model-usage"
import Example from "./examples/model-usage"

const COMPANIES = [
  {
    name: "Acme",
    models: [
      { label: "Mini", value: 4200000, tokens: 4200000, cost: 0.63, requests: 31000 },
      { label: "Pro", value: 900000, tokens: 900000, cost: 3.38, requests: 3000 },
    ],
  },
]

describe("ModelUsage", () => {
  it("renders per-company bars with a token total readout", () => {
    render(<ModelUsage companies={COMPANIES} />)
    expect(screen.getByText("Acme")).toBeTruthy()
    expect(screen.getByText(/TOTAL/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /Acme.*tokens/ })).toBeTruthy()
  })

  it("switches the readout to dollars under the Cost metric", () => {
    const onMetricChange = vi.fn()
    render(<ModelUsage companies={COMPANIES} onMetricChange={onMetricChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Cost" }))
    expect(onMetricChange).toHaveBeenCalledWith("cost")
    expect(screen.getByText(/\$4\.01 TOTAL/)).toBeTruthy()
  })

  it("reads out a segment on focus", () => {
    render(<ModelUsage companies={COMPANIES} />)
    fireEvent.focus(screen.getByRole("button", { name: /Acme, Mini/ }))
    expect(screen.getByText(/Acme.*Mini.*4\.2M/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
