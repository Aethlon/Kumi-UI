import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EvidenceList } from "./evidence-list"
import Example from "./examples/evidence-list"

const items = [
  { id: "e1", title: "Policy clause", source: { label: "Records policy" }, confidence: 90, kind: "document" as const },
  { id: "e2", title: "Latency metric", source: { label: "Warehouse" }, confidence: 60, kind: "dataset" as const, defaultVerified: true },
  { id: "e3", title: "Vendor quote", source: { label: "Interview" }, confidence: 40, kind: "quote" as const },
]

describe("EvidenceList", () => {
  it("renders items with verified and average-confidence counters", () => {
    render(<EvidenceList items={items} />)
    expect(screen.getByText("1/3 VERIFIED")).toBeTruthy()
    expect(screen.getByText(/AVG CONFIDENCE 63%/)).toBeTruthy()
    expect(screen.getByText("Policy clause")).toBeTruthy()
  })

  it("filters by kind", () => {
    render(<EvidenceList items={items} />)
    fireEvent.click(screen.getByRole("button", { name: "DATASETS" }))
    expect(screen.getByText("Latency metric")).toBeTruthy()
    expect(screen.queryByText("Policy clause")).toBeNull()
  })

  it("filters to verified only and updates the counter on toggle", () => {
    render(<EvidenceList items={items} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Mark verified" })[0])
    expect(screen.getByText("2/3 VERIFIED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "VERIFIED ONLY" }))
    expect(screen.getByText("Latency metric")).toBeTruthy()
    expect(screen.queryByText("Vendor quote")).toBeNull()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("shows an empty state for an empty list", () => {
    render(<EvidenceList items={[]} />)
    expect(screen.getByText("No evidence collected yet.")).toBeTruthy()
  })
})
