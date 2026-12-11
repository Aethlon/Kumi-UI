import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { KeyFindings } from "./key-findings"

afterEach(cleanup)

describe("KeyFindings", () => {
  it("renders numbered findings with severity and dotmatrix meta", () => {
    const { container } = render(
      <KeyFindings
        findings={[
          {
            id: "F-1",
            title: "Conversion dropped",
            detail: "Mobile sessions drove the dip.",
            severity: "critical",
            score: 92,
            source: "funnel",
          },
          { id: "F-2", title: "Index rebuilt", severity: "info" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="key-findings"]')).toBeTruthy()
    expect(screen.getByText("01")).toBeTruthy()
    expect(screen.getByText("02")).toBeTruthy()
    expect(screen.getByText("Conversion dropped")).toBeTruthy()
    expect(screen.getByText("Critical")).toBeTruthy()
    expect(screen.getByText("score 92")).toBeTruthy()
    expect(screen.getByText("2 findings")).toBeTruthy()
  })

  it("shows an empty state when there are no findings", () => {
    render(<KeyFindings findings={[]} emptyMessage="Nothing flagged." />)
    expect(screen.getByText("Nothing flagged.")).toBeTruthy()
    expect(screen.getByText("0 findings")).toBeTruthy()
  })
})

describe("KeyFindings example", () => {
  it("shows every finding in the static representative state", async () => {
    const { default: Example } = await import("./examples/key-findings")
    render(<Example />)
    expect(screen.getByText(/Checkout conversion dropped/)).toBeTruthy()
    expect(screen.getByText(/Search latency improved/)).toBeTruthy()
    expect(screen.getByText(/SHOWING: ALL/i)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", async () => {
    const { default: Example } = await import("./examples/key-findings")
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("rows stage in on mount", async () => {
    const { container } = render(<KeyFindings findings={[{ id: "F-1", title: "One", severity: "info" }]} />)
    const list = container.querySelector("ol")
    expect(list?.className).toContain("s02-list-in")
  })
})
