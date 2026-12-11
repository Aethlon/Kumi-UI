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
  it("autoplays between weeks and hands over on interaction", async () => {
    const { default: Example } = await import("./examples/highlights-card")
    const { container } = render(<Example />)
    expect(screen.getByText("128,400")).toBeTruthy()
    expect(screen.getByText("Week 42 · current")).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("128,400")).toBeTruthy()
  })
})
