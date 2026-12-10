import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ResearcherPanel } from "./researcher-panel"
import { ResearcherPanelExample } from "./examples/researcher-panel"

describe("ResearcherPanel", () => {
  it("renders sources with confidence badges and exposes a data-slot", () => {
    const { container } = render(
      <ResearcherPanel
        sources={[
          {
            id: "src1",
            title: "Pricing specification",
            source: "Internal handbook",
            domain: "handbook.internal",
            status: "done",
            confidence: "high",
          },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="researcher-panel"]')).toBeTruthy()
    expect(screen.getByText("Pricing specification")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    expect(screen.getByText(/INTERNAL HANDBOOK/)).toBeTruthy()
    expect(screen.getByText(/handbook\.internal/)).toBeTruthy()
  })

  it("shows an empty state when there are no sources", () => {
    render(<ResearcherPanel sources={[]} />)
    expect(screen.getByText("No sources gathered yet.")).toBeTruthy()
  })

  it("advances a source status from the interactive example", () => {
    render(<ResearcherPanelExample />)
    expect(screen.getAllByText("Reading")).toHaveLength(1)
    fireEvent.click(screen.getByRole("button", { name: "Advance source Legacy invoice archive sample" }))
    expect(screen.getAllByText("Reading")).toHaveLength(2)
  })
})
