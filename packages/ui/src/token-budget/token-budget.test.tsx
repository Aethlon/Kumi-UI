/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TokenBudget } from "./token-budget"
import Example from "./examples/token-budget"

const Story = () => <Example />

describe("token-budget", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("marks runs over the limit with a printed count and an accessible summary", () => {
    const { container } = render(
      <TokenBudget limit={20000} runs={[10000, 25000, 30000]} />,
    )
    expect(screen.getByText(/2 OVER/)).toBeTruthy()
    expect(screen.getByText("LIMIT")).toBeTruthy()
    const chart = container.querySelector('[role="img"]')
    expect(chart?.getAttribute("aria-label")).toContain("2 over limit")
    const overBar = container.querySelector(".bg-rx-rose")
    expect(overBar).toBeTruthy()
    expect(overBar?.className).toContain("duration-300")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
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
