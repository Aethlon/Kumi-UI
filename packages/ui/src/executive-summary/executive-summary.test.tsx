import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ExecutiveSummary } from "./executive-summary"
import { executiveSummaryVariants } from "./executive-summary.variants"
import Example from "./examples/executive-summary"

const METRICS = [
  { id: "rev", label: "Revenue", value: "$4.2M", delta: "+8% QoQ", trend: "up" as const },
  { id: "churn", label: "Churn", value: "1.9%", delta: "-0.4pt", trend: "down" as const },
  { id: "nps", label: "NPS", value: "52", delta: "Flat", trend: "flat" as const },
]

describe("ExecutiveSummary", () => {
  it("renders headline, meta and key-number tiles with trends", () => {
    const { container } = render(
      <ExecutiveSummary
        headline="Growth held while churn hit a yearly low."
        summary="Two enterprise deals slipped to Q4."
        metrics={METRICS}
        highlights={["Support backlog cleared."]}
        meta="Q3 · Updated Thu"
      />,
    )
    expect(container.querySelector('[data-slot="executive-summary"]')).toBeTruthy()
    expect(screen.getByText("Growth held while churn hit a yearly low.")).toBeTruthy()
    expect(screen.getByText("Key numbers")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="executive-summary-metric"]')).toHaveLength(3)
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    expect(screen.getByText("$4.2M")).toBeTruthy()
    expect(screen.getByText(/Trend up/)).toBeTruthy()
    expect(screen.getByText("Support backlog cleared.")).toBeTruthy()
  })

  it("fires the CTA and records opens", () => {
    const onAction = vi.fn()
    render(<ExecutiveSummary headline="Headline." onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Read the full summary" }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Opened ×1/)).toBeTruthy()
  })

  it("hides the CTA without a handler", () => {
    render(<ExecutiveSummary headline="Headline only." />)
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(executiveSummaryVariants({})).toContain("rounded-2xl")
    expect(executiveSummaryVariants({ density: "compact" })).toContain("p-4")
    expect(executiveSummaryVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("ExecutiveSummaryExample", () => {
  it("tracks CTA clicks in the readout and hands over on interaction", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Read the full summary" }))
    expect(screen.getByText(/Full summary opened/)).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Read the full summary" }))
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
