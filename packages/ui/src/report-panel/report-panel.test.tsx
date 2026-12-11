import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReportPanel } from "./report-panel"
import { reportPanelVariants } from "./report-panel.variants"
import Example from "./examples/report-panel"

const SECTIONS = [
  { id: "exec", title: "Executive summary", body: <p>Revenue narrative.</p>, meta: "Page 1" },
  { id: "detail", title: "Findings", body: <p>Finding narrative.</p>, meta: "Pages 2–5" },
  { id: "appendix", title: "Appendix", body: <p>Appendix narrative.</p> },
]

describe("ReportPanel", () => {
  it("renders the first section in a labelled scrolling pane", () => {
    const { container } = render(<ReportPanel sections={SECTIONS} />)
    expect(container.querySelector('[data-slot="report-panel"]')).toBeTruthy()
    expect(screen.getByText("Revenue narrative.")).toBeTruthy()
    expect(screen.getByLabelText("Executive summary section content")).toBeTruthy()
    expect(screen.getByText("Section 1/3")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Previous section/ })).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("navigates via TOC and Next/Previous, firing the callback", () => {
    const onSectionChange = vi.fn()
    render(<ReportPanel sections={SECTIONS} onSectionChange={onSectionChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Findings/ }))
    expect(onSectionChange).toHaveBeenCalledWith("detail")
    expect(screen.getByText("Finding narrative.")).toBeTruthy()
    expect(screen.getByText("Section 2/3")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Next section/ }))
    expect(onSectionChange).toHaveBeenCalledWith("appendix")
    expect(screen.getByText("Appendix narrative.")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Next section/ })).toHaveProperty(
      "disabled",
      true,
    )

    fireEvent.click(screen.getByRole("button", { name: /Previous section/ }))
    expect(screen.getByText("Finding narrative.")).toBeTruthy()
  })

  it("renders the empty state", () => {
    render(<ReportPanel sections={[]} emptyLabel="Report pending." />)
    expect(screen.getByText("Report pending.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(reportPanelVariants({})).toContain("rounded-2xl")
    expect(reportPanelVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("ReportPanelExample", () => {
  it("moves to the next section from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Next section/ }))
    expect(screen.getByText(/Section 2 of 3/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/Section 1 of 3/)).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("reading pane contains its own scroll and nav items keep 44px targets on touch", () => {
    const { container } = render(<ReportPanel sections={SECTIONS} />)
    const pane = container.querySelector('[data-slot="report-panel-body"]')
    expect(pane?.className).toContain("overscroll-contain")
    expect(screen.getByRole("button", { name: /Findings/ }).className).toContain("min-h-11")
    expect(container.querySelector('nav[aria-label="Report sections"]')?.className).toContain(
      "s02-list-in",
    )
  })
})
