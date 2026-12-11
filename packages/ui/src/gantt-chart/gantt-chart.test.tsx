/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/gantt-chart"

const Story = () => <Example />

describe("gantt-chart", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders living example bars with 44px hit targets and hands over on interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))

    const design = screen.getByRole("button", { name: /Design system, .*62% complete, on track/ })
    expect(design.className).toContain("h-11")
    const milestone = screen.getByRole("button", { name: /Launch milestone/ })
    expect(milestone.className).toContain("size-11")

    fireEvent.pointerDown(design)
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
