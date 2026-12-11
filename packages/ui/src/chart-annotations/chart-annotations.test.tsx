import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChartAnnotations } from "./chart-annotations"
import { chartAnnotationsVariants } from "./chart-annotations.variants"
import Example from "./examples/chart-annotations"

const ANNOTATIONS = [
  { id: "n1", label: "Launch", description: "Beta shipped", position: 14, meta: "MAR 12", tone: "sky" as const },
  { id: "n2", label: "Dip", description: "Ingest outage", position: 44, tone: "rose" as const },
]

describe("ChartAnnotations", () => {
  it("renders overlay markers and list rows with the same numbers", () => {
    const { container } = render(<ChartAnnotations annotations={ANNOTATIONS} />)
    expect(container.querySelectorAll('[data-slot="chart-annotations-marker"]').length).toBe(2)
    expect(screen.getAllByText("Launch").length).toBeGreaterThan(0)
    expect(screen.getByText("Beta shipped")).toBeTruthy()
    expect(screen.getByText("MAR 12")).toBeTruthy()
    expect(screen.getByText("X 44")).toBeTruthy()
  })

  it("reports selection from both marker and row", () => {
    const onSelect = vi.fn()
    render(<ChartAnnotations annotations={ANNOTATIONS} selectedId="n1" onSelect={onSelect} />)
    const markers = screen.getAllByRole("button", { name: /Annotation 2: Dip/ })
    expect(markers.length).toBe(2)
    fireEvent.click(markers[0])
    expect(onSelect).toHaveBeenCalledWith("n2", expect.objectContaining({ label: "Dip" }))
  })

  it("respects list-only and overlay-only layouts", () => {
    const { container, rerender } = render(<ChartAnnotations annotations={ANNOTATIONS} layout="list" />)
    expect(container.querySelector('[data-slot="chart-annotations-track"]')).toBeNull()
    rerender(<ChartAnnotations annotations={ANNOTATIONS} layout="overlay" />)
    expect(container.querySelector('[data-slot="chart-annotations-row"]')).toBeNull()
    expect(container.querySelector('[data-slot="chart-annotations-track"]')).toBeTruthy()
  })

  it("renders the empty state", () => {
    render(<ChartAnnotations />)
    expect(screen.getByText("No annotations")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(chartAnnotationsVariants({ variant: "quiet" })).toContain("p-1")
  })

  it("markers and rows are 44px targets and expose selected state", () => {
    const { container } = render(<ChartAnnotations annotations={ANNOTATIONS} selectedId="n2" onSelect={vi.fn()} />)
    const selectedMarker = container.querySelector('[data-slot="chart-annotations-marker"][data-selected="true"]')
    expect(selectedMarker).toBeTruthy()
    expect(selectedMarker?.className).toContain("min-h-11")
    expect(selectedMarker?.className).toContain("focus-visible:ring-3")
    const selectedRow = container.querySelector('[data-slot="chart-annotations-row"][data-selected="true"]')
    expect(selectedRow?.className).toContain("min-h-11")
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("example selection readout follows clicks and hands over permanently", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/SELECTED \/ DIP/)).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: /Annotation 4: Peak/ })[0])
    expect(screen.getByText(/SELECTED \/ PEAK/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
