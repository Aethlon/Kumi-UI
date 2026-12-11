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

  it("tweens meter fills between rate changes", () => {
    const { container } = render(<BurnRateCard fastRate={2.4} slowRate={1.2} />)
    const indicator = container.querySelector('[data-slot="progress-indicator"]')
    expect(indicator?.className).toContain("duration-500")
    expect(indicator?.className).toContain("transition-[width,background-color]")
    expect(indicator?.className).toContain("bg-rx-rose")
  })

  it("starts on the normal stage in the living example and hands over on press", () => {
    const { container } = render(<BurnRateCardExample />)
    expect(screen.getAllByText("NORMAL").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/FAST ×0\.60/)).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
