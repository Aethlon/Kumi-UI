/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/confidence-indicator"
import { ConfidenceIndicator } from "./confidence-indicator"

const Story = () => <Example />

describe("confidence-indicator", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("ConfidenceIndicator", () => {
  it("prints the band word beside the percent for each tone", () => {
    const { rerender, container } = render(<ConfidenceIndicator value={92} label="Retrieval" />)
    expect(screen.getByText(/92%/)).toBeTruthy()
    expect(screen.getByText(/High/)).toBeTruthy()
    expect(container.querySelector('[data-band="high"]')).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toContain("High")
    rerender(<ConfidenceIndicator value={55} label="Retrieval" />)
    expect(container.querySelector('[data-band="moderate"]')).toBeTruthy()
    rerender(<ConfidenceIndicator value={12} label="Retrieval" />)
    expect(container.querySelector('[data-band="low"]')).toBeTruthy()
    expect(screen.getByText(/12%/)).toBeTruthy()
  })

  it("clamps out-of-range values", () => {
    render(<ConfidenceIndicator value={140} label="Retrieval" />)
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("100")
  })
})
