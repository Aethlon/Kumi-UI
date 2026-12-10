import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { HighlightsCard } from "./highlights-card"

afterEach(cleanup)

describe("HighlightsCard", () => {
  it("renders stat values, delta badges and sparklines", () => {
    const { container } = render(
      <HighlightsCard
        stats={[
          { id: "a", label: "Conversion", value: 4.8, unit: "%", delta: "+0.6%", deltaDirection: "up", spark: [4, 4.4, 4.8] },
          { id: "b", label: "New ARR", value: 128400, unit: "USD" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="highlights-card"]')).toBeTruthy()
    expect(screen.getByText("Conversion")).toBeTruthy()
    expect(screen.getByText("4.8")).toBeTruthy()
    expect(screen.getByText("+0.6%")).toBeTruthy()
    expect(screen.getByText("128,400")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
  })

  it("shows an empty state without stats", () => {
    render(<HighlightsCard stats={[]} emptyMessage="Nothing highlighted." />)
    expect(screen.getByText("Nothing highlighted.")).toBeTruthy()
  })
})

describe("HighlightsCard example", () => {
  it("switches between weeks", async () => {
    const { default: Example } = await import("./examples/highlights-card")
    render(<Example />)
    expect(screen.getByText("128,400")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Last week" }))
    expect(screen.getByText("114,500")).toBeTruthy()
    expect(screen.queryByText("128,400")).toBeNull()
  })
})
