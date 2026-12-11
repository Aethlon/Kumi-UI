import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LatencyBar } from "./latency-bar"
import { LatencyBarExample } from "./examples/latency-bar"

describe("LatencyBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<LatencyBar label="p95 latency" valueMs={180} budgetMs={250} />)
    expect(screen.getByText("p95 latency")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("180")
    expect(meter.getAttribute("aria-valuemax")).toBe("250")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("p95 latency")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<LatencyBar label="p95 latency" valueMs={180} budgetMs={250} />)
    expect(container.querySelector('[data-slot="latency-bar"]')).toBeTruthy()
  })

  it("turns rose when over budget and expands the scale", () => {
    const { container } = render(<LatencyBar label="p95 latency" valueMs={320} budgetMs={250} />)
    expect(container.querySelector('[data-slot="latency-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(container.querySelector('[data-slot="latency-bar"]')?.getAttribute("data-over")).toBe("true")
    expect(screen.getByRole("meter").getAttribute("aria-valuemax")).toBe("320")
    expect(screen.getByText(/OVER BY 70 MS/)).toBeTruthy()
  })

  it("tweens tone and restages the readout when the value crosses the budget", () => {
    const { container, rerender } = render(<LatencyBar label="p95 latency" valueMs={180} budgetMs={250} />)
    const root = container.querySelector('[data-slot="latency-bar"]')
    expect(root?.getAttribute("data-tone")).toBe("brand")
    expect(root?.hasAttribute("data-over")).toBe(false)
    const valueSpan = Array.from(container.querySelectorAll("span")).find((s) => s.textContent === "180")
    expect(valueSpan?.className).toContain("s02-pop-in")

    rerender(<LatencyBar label="p95 latency" valueMs={280} budgetMs={250} />)
    expect(root?.getAttribute("data-tone")).toBe("rose")
    expect(root?.getAttribute("data-over")).toBe("true")
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toContain("over budget")
  })

  it("living example starts static under reduced motion and hands over on interaction", () => {
    const { container } = render(<LatencyBarExample />)
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("180")
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.queryByRole("button", { name: "Increase value" })).toBeNull()
  })
})
