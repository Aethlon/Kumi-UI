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
    const badge = screen.getByText("WITHIN LIMIT")
    expect(badge).toBeTruthy()
    expect(badge.className).toContain("text-rx-emerald")
    expect(screen.getByText(/300 MS FROM LIMIT/)).toBeTruthy()
  })

  it("stepper targets are 44px in the example", () => {
    render(<ThresholdCardExample />)
    expect(screen.getByRole("button", { name: "Increase value" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Decrease value" }).className).toContain("min-w-11")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<ThresholdCardExample />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("crosses into breach from the interactive example", () => {
    render(<ThresholdCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getByText("BREACHED")).toBeTruthy()
  })
})
