/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EvalDashboard } from "./eval-dashboard"
import Example from "./examples/eval-dashboard"

const Story = () => <Example />

describe("eval-dashboard", () => {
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

describe("EvalDashboard states", () => {
  it("prints metric scores, meters and the average badge", () => {
    render(
      <EvalDashboard
        metrics={[
          { label: "Faithfulness", score: 0.92 },
          { label: "Safety", score: 0.4 },
        ]}
      />,
    )
    expect(screen.getByText("Faithfulness")).toBeTruthy()
    expect(screen.getByText(/92%/)).toBeTruthy()
    expect(screen.getByRole("meter", { name: "Faithfulness" }).getAttribute("aria-valuenow")).toBe("92")
    expect(screen.getByText(/AVG 66%/)).toBeTruthy()
  })

  it("renders the empty state with no metrics", () => {
    render(<EvalDashboard metrics={[]} />)
    expect(screen.getByText("No evaluation metrics yet.")).toBeTruthy()
    expect(screen.queryByRole("meter")).toBeNull()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
