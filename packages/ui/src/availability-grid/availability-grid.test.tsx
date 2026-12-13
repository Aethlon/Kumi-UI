import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AvailabilityGrid } from "./availability-grid"
import type { AvailabilitySegmentState } from "./availability-grid.types"

const SEGMENTS: AvailabilitySegmentState[] = ["ok", "ok", "failed", "degraded", "nodata", "ok"]

describe("AvailabilityGrid", () => {
  it("renders the headline, caption from derived failed+degraded count, and axis", () => {
    render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} />)
    expect(screen.getByText("Availability")).toBeTruthy()
    expect(screen.getByText("health checks")).toBeTruthy()
    expect(screen.getByText("99.80")).toBeTruthy()
    expect(screen.getByText("%")).toBeTruthy()
    // 1 failed + 1 degraded = 2 derived failed checks.
    expect(screen.getByText("2 failed checks in this range")).toBeTruthy()
    expect(screen.getByText("60m ago")).toBeTruthy()
    expect(screen.getByText("now")).toBeTruthy()
  })

  it("honours a failedCount override and a custom formatValue", () => {
    render(
      <AvailabilityGrid
        uptime={99.8}
        segments={SEGMENTS}
        failedCount={11}
        formatValue={(value) => value.toFixed(1)}
      />,
    )
    expect(screen.getByText("99.8")).toBeTruthy()
    expect(screen.getByText("11 failed checks in this range")).toBeTruthy()
  })

  it("says no failed checks when every segment is operational", () => {
    render(<AvailabilityGrid uptime={100} segments={["ok", "ok", "ok"]} />)
    expect(screen.getByText("100.00")).toBeTruthy()
    expect(screen.getByText("No failed checks in this range")).toBeTruthy()
  })

  it("renders one segment per check with tone classes by state", () => {
    const { container } = render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} />)
    const segments = container.querySelectorAll("[data-state]")
    expect(segments.length).toBe(6)

    const failed = container.querySelectorAll('[data-state="failed"]')
    expect(failed.length).toBe(1)
    expect(failed[0]?.className.split(/\s+/)).toContain("bg-rx-rose")

    const degraded = container.querySelector('[data-state="degraded"]')
    expect(degraded?.className.split(/\s+/)).toContain("bg-rx-rose/50")
    expect(container.querySelector('[data-state="ok"]')?.className).toContain(
      "bg-foreground/25",
    )
    expect(container.querySelector('[data-state="nodata"]')?.className).toContain(
      "bg-foreground/10",
    )
    // Reduced motion collapses the mount stagger to the end state.
    expect(container.querySelector('[data-state="ok"]')?.className).toContain(
      "motion-reduce:transition-none",
    )
  })

  it("summarises the strip for assistive technology", () => {
    render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} />)
    const strip = screen.getByRole("img", { name: /Availability 99\.80%/ })
    expect(strip).toBeTruthy()
    expect(strip.getAttribute("aria-label")).toContain("2 failed checks")
  })

  it("shows a following tooltip chip on hover", () => {
    const { container } = render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} />)
    const failed = container.querySelector('[data-state="failed"]')
    expect(failed).toBeTruthy()
    // Index 2 of 6 over 60 minutes: (6 - 1 - 2) * 10 = 30m ago.
    fireEvent.mouseOver(failed as Element)
    expect(screen.getByRole("tooltip").textContent).toBe("Failed · 30m ago")
    expect(screen.getByText("Failed · 30m ago")).toBeTruthy()

    const first = container.querySelector('[data-segment-index="0"]')
    fireEvent.mouseOver(first as Element)
    expect(screen.getByText("Operational · 50m ago")).toBeTruthy()
  })

  it("moves the active segment with arrow keys, Home and End", () => {
    render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} />)
    const strip = screen.getByRole("img", { name: /99\.80%/ })

    // No active segment yet; ArrowRight starts at the oldest segment.
    fireEvent.keyDown(strip, { key: "ArrowRight" })
    expect(screen.getByText("Operational · 50m ago")).toBeTruthy()
    expect(strip.getAttribute("data-active-index")).toBe("0")

    fireEvent.keyDown(strip, { key: "ArrowRight" })
    expect(screen.getByText("Operational · 40m ago")).toBeTruthy()

    fireEvent.keyDown(strip, { key: "ArrowLeft" })
    expect(screen.getByText("Operational · 50m ago")).toBeTruthy()

    fireEvent.keyDown(strip, { key: "End" })
    expect(screen.getByText("Operational · 0m ago")).toBeTruthy()
    expect(strip.getAttribute("data-active-index")).toBe("5")

    // ArrowRight clamps at the newest segment.
    fireEvent.keyDown(strip, { key: "ArrowRight" })
    expect(screen.getByText("Operational · 0m ago")).toBeTruthy()

    fireEvent.keyDown(strip, { key: "Home" })
    expect(screen.getByText("Operational · 50m ago")).toBeTruthy()
    expect(strip.getAttribute("data-active-index")).toBe("0")
  })

  it("renders an empty state when segments is empty", () => {
    const { container } = render(<AvailabilityGrid uptime={100} segments={[]} />)
    expect(screen.getByText("100.00")).toBeTruthy()
    expect(screen.getByText("No checks in this range")).toBeTruthy()
    expect(container.querySelectorAll("[data-state]").length).toBe(0)
    expect(container.querySelector("[data-empty-strip]")).toBeTruthy()
    expect(screen.getByRole("img", { name: /no checks in this range/ })).toBeTruthy()
    expect(container.querySelector('[data-slot="availability-grid"]')).toBeTruthy()
  })

  it("applies quiet variant and sm strip height", () => {
    render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} variant="quiet" size="sm" />)
    const root = screen.getByText("Availability").closest('[data-slot="availability-grid"]')
    expect(root?.className).toContain("bg-transparent")
    const strip = screen.getByRole("img", { name: /99\.80%/ })
    expect(strip.className).toContain("h-10")
  })

  it("uses windowMinutes for the axis and tooltip offsets", () => {
    render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} windowMinutes={120} />)
    expect(screen.getByText("120m ago")).toBeTruthy()
    const strip = screen.getByRole("img", { name: /99\.80%/ })
    fireEvent.keyDown(strip, { key: "ArrowRight" })
    // Index 0 of 6 over 120 minutes: 5 * 20 = 100m ago.
    expect(screen.getByText("Operational · 100m ago")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<AvailabilityGrid uptime={99.8} segments={SEGMENTS} />)
    expect(container.querySelector('[data-slot="availability-grid"]')).toBeTruthy()
  })
})
