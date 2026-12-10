import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReportHeader } from "./report-header"
import { reportHeaderVariants } from "./report-header.variants"
import Example from "./examples/report-header"

describe("ReportHeader", () => {
  it("renders title heading, kind/status badges and meta", () => {
    const { container } = render(
      <ReportHeader
        title="Q3 revenue audit"
        subtitle="Reconciled against billing exports."
        kind="audit"
        status="ready"
        meta={["Finance", "Updated Thu 17:00"]}
      />,
    )
    expect(container.querySelector('[data-slot="report-header"]')).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Q3 revenue audit" })).toBeTruthy()
    expect(screen.getByText("Audit")).toBeTruthy()
    expect(screen.getByText("Ready")).toBeTruthy()
    expect(screen.getByText(/Updated Thu 17:00/)).toBeTruthy()
  })

  it("fires share/download/print and reports the last action", () => {
    const onShare = vi.fn()
    const onDownload = vi.fn()
    const onPrint = vi.fn()
    render(
      <ReportHeader
        title="Forecast"
        onShare={onShare}
        onDownload={onDownload}
        onPrint={onPrint}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Share" }))
    fireEvent.click(screen.getByRole("button", { name: "Download" }))
    fireEvent.click(screen.getByRole("button", { name: "Print" }))
    expect(onShare).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledTimes(1)
    expect(onPrint).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Last action · printed/)).toBeTruthy()
  })

  it("hides actions without handlers", () => {
    render(<ReportHeader title="Static header" />)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(reportHeaderVariants({})).toContain("rounded-2xl")
    expect(reportHeaderVariants({ density: "compact" })).toContain("py-3")
    expect(reportHeaderVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("ReportHeaderExample", () => {
  it("records the clicked action in the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Download" }))
    expect(screen.getByText(/Download clicked/)).toBeTruthy()
  })
})
