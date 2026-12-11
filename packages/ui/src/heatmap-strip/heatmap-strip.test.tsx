import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HeatmapStrip } from "./heatmap-strip"

afterEach(cleanup)

describe("HeatmapStrip", () => {
  it("renders a cell per value with percentage titles and peak", () => {
    const { container } = render(<HeatmapStrip values={[0, 0.5, 1]} />)
    expect(container.querySelector('[data-slot="heatmap-strip"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="heatmap-strip-cell"]')).toHaveLength(3)
    expect(screen.getByRole("button", { name: "Cell 3: 100%" })).toBeTruthy()
    expect(screen.getByText(/PEAK 100%/)).toBeTruthy()
    expect(screen.getByText(/Less/)).toBeTruthy()
    // Cells stagger in once on mount (<=300ms cap) from a wrapper span, so the
    // button's own hover/press transforms stay live after the entrance.
    expect(container.querySelector('[role="group"]')?.className).toContain("s02-list-in")
    const cellButton = screen.getByRole("button", { name: "Cell 3: 100%" })
    expect(cellButton.className).toContain("min-h-11")
    expect(cellButton.className).toContain("active:scale-[0.98]")
    expect(cellButton.className).toContain("focus-visible:ring-3")
  })

  it("updates readout on hover and reports selection through callbacks", () => {
    const onHover = vi.fn()
    const onSelect = vi.fn()
    render(
      <HeatmapStrip
        cells={[
          { label: "Mon 09:00", value: 42 },
          { label: "Mon 10:00", value: 80 },
        ]}
        maxValue={100}
        unit="req/s"
        onCellHover={onHover}
        onCellSelect={onSelect}
      />,
    )
    const cell = screen.getByRole("button", { name: "Mon 09:00: 42 req/s" })
    fireEvent.mouseEnter(cell)
    expect(onHover).toHaveBeenCalledWith({ label: "Mon 09:00", value: 42 }, 0)
    expect(screen.getByText(/Mon 09:00: 42 req\/s/)).toBeTruthy()
    fireEvent.click(cell)
    expect(onSelect).toHaveBeenCalledWith({ label: "Mon 09:00", value: 42 }, 0)
    expect(cell.getAttribute("aria-pressed")).toBe("true")
    fireEvent.mouseLeave(cell)
    expect(screen.getByText(/Mon 09:00: 42 req\/s/)).toBeTruthy()
  })

  it("renders its living example static under reduced motion and hands over on cell select", async () => {
    const { default: Example } = await import("./examples/heatmap-strip")
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getAllByRole("button")[0])
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.queryByRole("button", { name: "Peak range" })).toBeNull()
  })

  it("renders a default sample when no data is passed", () => {
    const { container } = render(<HeatmapStrip />)
    expect(container.querySelectorAll('[data-slot="heatmap-strip-cell"]').length).toBeGreaterThan(0)
  })
})
