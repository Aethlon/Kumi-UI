/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CostWaterfall } from "./cost-waterfall"
import Example from "./examples/cost-waterfall"

const Story = () => <Example />

const STEPS = [
  { label: "Planner", cost: 0.42, tokens: 18400 },
  { label: "Synthesis", cost: 1.24, tokens: 52900 },
]

describe("cost-waterfall", () => {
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

describe("CostWaterfall states", () => {
  it("prints step labels, values and the total", () => {
    render(<CostWaterfall steps={STEPS} />)
    expect(screen.getByText("Planner")).toBeTruthy()
    expect(screen.getByText("$0.42")).toBeTruthy()
    expect(screen.getByText("$1.66 TOTAL")).toBeTruthy()
  })

  it("switches the printed values to tokens on metric toggle", () => {
    render(<CostWaterfall steps={STEPS} />)
    fireEvent.click(screen.getByRole("button", { name: "Tokens" }))
    expect(screen.getByText("18.4K")).toBeTruthy()
    expect(screen.getByText("71.3K TOKENS")).toBeTruthy()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
