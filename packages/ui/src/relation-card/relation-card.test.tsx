import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { RelationCard } from "./relation-card"
import Example from "./examples/relation-card"

describe("RelationCard", () => {
  it("renders the full triple with predicate and confidence", () => {
    render(
      <RelationCard
        subject="Atlas Agent"
        predicate="built by"
        objectLabel="Kumi Studio"
        confidence={0.94}
        source="DOC-118"
      />,
    )
    expect(screen.getByText("Atlas Agent")).toBeTruthy()
    expect(screen.getByText("built by")).toBeTruthy()
    expect(screen.getByText("Kumi Studio")).toBeTruthy()
    expect(screen.getByText("94%")).toBeTruthy()
    expect(screen.getByText("DOC-118")).toBeTruthy()
    expect(screen.getByLabelText("Atlas Agent built by Kumi Studio")).toBeTruthy()
  })

  it("selects on click and Enter when onSelect is set", () => {
    const onSelect = vi.fn()
    render(
      <RelationCard
        subject="A"
        predicate="links"
        objectLabel="B"
        onSelect={onSelect}
      />,
    )
    const row = screen.getByRole("button")
    fireEvent.click(row)
    fireEvent.keyDown(row, { key: "Enter" })
    expect(onSelect).toHaveBeenCalledTimes(2)
    expect(onSelect.mock.calls[0][0]).toEqual({ subject: "A", predicate: "links", objectLabel: "B" })
  })

  it("example selection updates the live readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByText("Berlin"))
    expect(screen.getByText(/SELECTED · ATLAS AGENT HOSTED IN BERLIN/)).toBeTruthy()
  })
})
