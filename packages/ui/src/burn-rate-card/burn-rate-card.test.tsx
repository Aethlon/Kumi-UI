import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BurnRateCard } from "./burn-rate-card"
import { BurnRateCardExample } from "./examples/burn-rate-card"

describe("BurnRateCard", () => {
  it("renders fast and slow window meters", () => {
    render(<BurnRateCard service="API platform" fastRate={2.4} slowRate={1.2} />)
    expect(screen.getAllByRole("meter")).toHaveLength(2)
    expect(screen.getByText("PAGE")).toBeTruthy()
    expect(screen.getByText(/Page now/)).toBeTruthy()
  })

  it("exposes a data-slot with tone", () => {
    const { container } = render(<BurnRateCard fastRate={0.5} slowRate={0.4} />)
    expect(container.querySelector('[data-slot="burn-rate-card"]')?.getAttribute("data-tone")).toBe("normal")
    expect(screen.getByText("NORMAL")).toBeTruthy()
  })

  it("reads ticket when only the slow window burns", () => {
    render(<BurnRateCard fastRate={0.9} slowRate={1.4} />)
    expect(screen.getByText("TICKET")).toBeTruthy()
  })

  it("pages from the interactive example", () => {
    render(<BurnRateCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getByText("PAGE")).toBeTruthy()
  })
})
