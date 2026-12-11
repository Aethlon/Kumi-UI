import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReportCard } from "./report-card"
import { reportCardVariants } from "./report-card.variants"
import Example from "./examples/report-card"

describe("ReportCard", () => {
  it("renders kind/status badges and dotmatrix meta", () => {
    const { container } = render(
      <ReportCard
        title="Q3 revenue audit"
        description="Reconciled against billing exports."
        kind="audit"
        status="ready"
        meta={["Finance", "Updated Thu 17:00", "12 pages"]}
      />,
    )
    expect(container.querySelector('[data-slot="report-card"]')).toBeTruthy()
    expect(screen.getByText("Audit")).toBeTruthy()
    expect(screen.getByText("Ready")).toBeTruthy()
    expect(screen.getByText(/12 pages/)).toBeTruthy()
  })

  it("fires open/download callbacks", () => {
    const onOpen = vi.fn()
    const onDownload = vi.fn()
    render(<ReportCard title="Forecast" onOpen={onOpen} onDownload={onDownload} />)
    fireEvent.click(screen.getByRole("button", { name: /Open/ }))
    fireEvent.click(screen.getByRole("button", { name: /Download/ }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledTimes(1)
  })

  it("disables actions while processing", () => {
    render(
      <ReportCard
        title="Weekly rollup"
        status="processing"
        onOpen={vi.fn()}
        onDownload={vi.fn()}
      />,
    )
    expect(screen.getByRole("button", { name: /Open/ })).toHaveProperty("disabled", true)
    expect(screen.getByText(/Actions unlock when ready/)).toBeTruthy()
  })

  it("hides actions when no handlers are given", () => {
    render(<ReportCard title="Static tile" />)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(reportCardVariants({})).toContain("rounded-2xl")
    expect(reportCardVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("ReportCardExample", () => {
  it("tracks open and download clicks in the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: /Open/ })[0])
    fireEvent.click(screen.getAllByRole("button", { name: /Download/ })[0])
    expect(screen.getByText(/Opened: 1 · Downloaded: 1/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    // First card starts Ready, so Open is enabled before any handover.
    expect(screen.getAllByText("Ready").length).toBeGreaterThan(0)
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("status badge tints carry the printed status word", () => {
    render(<ReportCard title="Tint check" status="processing" />)
    const badge = screen.getByText("Processing")
    expect(badge.className).toContain("text-rx-sky")
    expect(badge.className).toContain("bg-rx-sky/15")
  })
})
