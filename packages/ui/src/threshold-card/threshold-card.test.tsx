import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThresholdCard } from "./threshold-card"
import { ThresholdCardExample } from "./examples/threshold-card"

describe("ThresholdCard", () => {
  it("renders a meter against its limit", () => {
    render(<ThresholdCard label="p95 latency limit" value={842} threshold={800} unit="ms" />)
    const meter = screen.getByRole("meter", { name: "p95 latency limit" })
    expect(meter.getAttribute("aria-valuenow")).toBe("842")
    expect(screen.getByText("BREACHED")).toBeTruthy()
  })

  it("exposes a data-slot with tone", () => {
    const { container } = render(<ThresholdCard value={100} threshold={800} />)
    const root = container.querySelector('[data-slot="threshold-card"]')
    expect(root?.getAttribute("data-tone")).toBe("ok")
  })

  it("reads within limit below the threshold", () => {
    render(<ThresholdCard value={500} threshold={800} unit="ms" />)
    expect(screen.getByText("WITHIN LIMIT")).toBeTruthy()
    expect(screen.getByText(/300 MS FROM LIMIT/)).toBeTruthy()
  })

  it("crosses into breach from the interactive example", () => {
    render(<ThresholdCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getByText("BREACHED")).toBeTruthy()
  })
})
