import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ProgressRing } from "./progress-ring"
import Example from "./examples/progress-ring"

describe("ProgressRing", () => {
  it("exposes meter ARIA with the raw value and percentage text", () => {
    const { container } = render(<ProgressRing value={72} label="Uptime" tone="emerald" />)
    expect(container.querySelector('[data-slot="progress-ring"]')).toBeTruthy()
    const meter = screen.getByRole("meter", { name: "Uptime" })
    expect(meter).toHaveAttribute("aria-valuenow", "72")
    expect(meter).toHaveAttribute("aria-valuemin", "0")
    expect(meter).toHaveAttribute("aria-valuemax", "100")
    expect(meter).toHaveAttribute("aria-valuetext", "72%")
    expect(screen.getByText("72%")).toBeTruthy()
  })

  it("maps a custom range onto the ring and clamps", () => {
    render(<ProgressRing value={150} min={0} max={200} label="Quota" />)
    const meter = screen.getByRole("meter", { name: "Quota" })
    expect(meter).toHaveAttribute("aria-valuenow", "150")
    expect(meter).toHaveAttribute("aria-valuemax", "200")
    expect(meter).toHaveAttribute("aria-valuetext", "75%")
  })

  it("tweens the arc with a reduced-motion-safe stroke transition", () => {
    const { container } = render(<ProgressRing value={72} label="Uptime" tone="emerald" />)
    const arc = container.querySelector("circle[stroke-dashoffset]") as SVGCircleElement
    expect(arc.getAttribute("class") ?? "").toContain("transition-[stroke-dashoffset]")
    expect(arc.getAttribute("class") ?? "").toContain("motion-reduce:transition-none")
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByRole("meter", { name: "Uptime" })).toHaveAttribute("aria-valuenow", "72")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("meter", { name: "Uptime" })).toHaveAttribute("aria-valuenow", "72")
  })
})
