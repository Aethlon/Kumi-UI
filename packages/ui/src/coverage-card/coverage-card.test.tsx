import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CoverageCard } from "./coverage-card"
import { CoverageCardExample } from "./examples/coverage-card"

describe("CoverageCard", () => {
  it("renders the overall meter and per-file meters", () => {
    render(
      <CoverageCard
        coveredLines={1240}
        totalLines={1476}
        files={[
          { name: "src/cart.ts", percent: 94 },
          { name: "src/checkout.ts", percent: 61 },
        ]}
      />,
    )
    expect(screen.getByText(/1,240 \/ 1,476 LINES COVERED/)).toBeTruthy()
    expect(screen.getByRole("meter", { name: "src/cart.ts coverage" })).toBeTruthy()
    expect(screen.getByRole("meter", { name: "Test coverage" }).getAttribute("aria-valuenow")).toBe("84")
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<CoverageCard files={[]} />)
    expect(container.querySelector('[data-slot="coverage-card"]')).toBeTruthy()
    expect(screen.getByText(/No per-file coverage yet/)).toBeTruthy()
  })

  it("renders the living example best-first initially", () => {
    render(<CoverageCardExample />)
    expect(screen.getByRole("meter", { name: "src/util/format.ts coverage" }).getAttribute("aria-valuenow")).toBe("100")
    expect(document.querySelectorAll('[data-slot="coverage-card"]')[0]?.getAttribute("data-percent")).toBe("84")
  })
})
