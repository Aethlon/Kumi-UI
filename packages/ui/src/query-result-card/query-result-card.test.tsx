import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { QueryResultCard } from "./query-result-card"

afterEach(cleanup)

describe("QueryResultCard", () => {
  it("renders rows with confidence meters and a summary footer", () => {
    const { container } = render(
      <QueryResultCard
        query="revenue by segment"
        footerCaption="ran in 212ms"
        rows={[
          { id: "r1", label: "Enterprise", value: 1842000, confidence: 0.96, meta: "segment" },
          { id: "r2", label: "Starter", value: 612000, confidence: 0.74 },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="query-result-card"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="query-result-row"]')).toHaveLength(2)
    expect(screen.getByText("1,842,000")).toBeTruthy()
    expect(screen.getByText("96%")).toBeTruthy()
    expect(screen.getByText(/avg conf 85%/)).toBeTruthy()
    expect(screen.getByText(/ran in 212ms/)).toBeTruthy()
    expect(
      screen.getByRole("progressbar", { name: /Confidence for Enterprise: 96%/ }),
    ).toBeTruthy()
  })

  it("shows an empty message without rows", () => {
    render(<QueryResultCard rows={[]} emptyMessage="Nothing matched." />)
    expect(screen.getByText("Nothing matched.")).toBeTruthy()
  })
})

describe("QueryResultCard example", () => {
  it("renders the sorted-by-confidence state with its footer", async () => {
    const { default: Example } = await import("./examples/query-result-card")
    const { container } = render(<Example />)
    const firstRow = container.querySelectorAll('[data-slot="query-result-row"]')[0]?.textContent ?? ""
    expect(firstRow).toContain("Enterprise")
    expect(screen.getByText(/avg conf 76%/)).toBeTruthy()
    expect(screen.getByText(/SORTED BY CONFIDENCE/i)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", async () => {
    const { default: Example } = await import("./examples/query-result-card")
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
