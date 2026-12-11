import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ConfidenceList } from "./confidence-list"
import { ConfidenceListExample } from "./examples/confidence-list"

describe("ConfidenceList", () => {
  it("renders per-item confidence with band labels", () => {
    render(
      <ConfidenceList
        items={[
          { label: "Invoice", confidence: 94 },
          { label: "Receipt", confidence: 43 },
        ]}
      />,
    )
    expect(screen.getByText("Invoice")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    expect(screen.getByText("Low")).toBeTruthy()
    expect(screen.getAllByRole("meter")).toHaveLength(2)
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<ConfidenceList items={[]} />)
    expect(container.querySelector('[data-slot="confidence-list"]')).toBeTruthy()
    expect(screen.getByText("No scored items yet.")).toBeTruthy()
  })

  it("labels each band with a printed word and data-band", () => {
    const { container } = render(
      <ConfidenceList
        items={[
          { label: "High item", confidence: 90 },
          { label: "Mid item", confidence: 60 },
          { label: "Low item", confidence: 20 },
        ]}
      />,
    )
    expect(container.querySelector('[data-band="high"]')).toBeTruthy()
    expect(container.querySelector('[data-band="moderate"]')).toBeTruthy()
    expect(container.querySelector('[data-band="low"]')).toBeTruthy()
    expect(screen.getByRole("meter", { name: "High item confidence" }).getAttribute("aria-valuetext")).toContain("High")
  })

  it("filters to needs-review items in the interactive example", () => {
    render(<ConfidenceListExample />)
    fireEvent.click(screen.getByRole("button", { name: "Needs review only" }))
    expect(screen.getByText("Receipt upload")).toBeTruthy()
    expect(screen.queryByText("Invoice #A-1042")).toBeNull()
  })
})
