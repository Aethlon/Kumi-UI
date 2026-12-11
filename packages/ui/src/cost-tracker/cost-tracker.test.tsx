/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CostTracker } from "./cost-tracker"
import Example from "./examples/cost-tracker"

const Story = () => <Example />

describe("cost-tracker", () => {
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

describe("CostTracker states", () => {
  it("renders budget share with a printed percent and amount left", () => {
    render(<CostTracker totalCost={18.42} tokens={684000} runs={128} budget={25} />)
    expect(screen.getByText(/74% OF BUDGET/)).toBeTruthy()
    expect(screen.getByText(/\$6\.58 LEFT/)).toBeTruthy()
    const bar = screen.getByRole("progressbar", { name: "Budget used" })
    expect(bar.getAttribute("aria-valuenow")).toBe("74")
  })

  it("clamps the meter value and prints OVER when spend exceeds budget", () => {
    const { container } = render(
      <CostTracker totalCost={31} tokens={900000} runs={150} budget={25} />,
    )
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100")
    expect(screen.getByText(/124% OF BUDGET · OVER/)).toBeTruthy()
    expect(
      container.querySelector('[data-slot="cost-tracker"]')?.getAttribute("data-over"),
    ).toBe("true")
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
