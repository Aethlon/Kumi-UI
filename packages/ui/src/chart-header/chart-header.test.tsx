import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChartHeader } from "./chart-header"
import { chartHeaderVariants } from "./chart-header.variants"
import Example from "./examples/chart-header"

describe("ChartHeader", () => {
  it("renders title, insight, meta, badge and actions and exposes the insight tone", () => {
    const { container } = render(
      <ChartHeader
        title="Agent runs"
        insight="Runs up 12% week over week"
        insightTone="up"
        meta="UPDATED 08:42"
        badgeLabel="LIVE"
        actions={<span>Range controls</span>}
      />,
    )
    expect(screen.getByText("Agent runs")).toBeTruthy()
    expect(screen.getByText(/Runs up 12%/)).toBeTruthy()
    expect(screen.getByText("UPDATED 08:42")).toBeTruthy()
    expect(screen.getByText("LIVE")).toBeTruthy()
    expect(screen.getByText("Range controls")).toBeTruthy()
    expect(container.querySelector('[data-slot="chart-header"]')?.getAttribute("data-insight-tone")).toBe("up")
  })

  it("omits empty slots cleanly", () => {
    render(<ChartHeader title="Only title" />)
    expect(screen.getByText("Only title")).toBeTruthy()
    expect(screen.queryByText("LIVE")).toBeNull()
  })

  it("exposes variants", () => {
    expect(chartHeaderVariants({ variant: "panel" })).toContain("bg-card")
    expect(chartHeaderVariants({ size: "lg" })).toContain("text-lg")
  })

  it("example range buttons update the insight, tone and hand over the loop", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/Runs up 12%/)).toBeTruthy()
    const flat = screen.getByRole("button", { name: "90D" })
    expect(flat.className).toContain("min-h-11")
    expect(flat.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(flat)
    expect(screen.getByText(/Runs flat after the March dip/)).toBeTruthy()
    expect(screen.getByText(/RANGE \/ 90D/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "90D" }).getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-slot="chart-header"]')?.getAttribute("data-insight-tone")).toBe("flat")
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
