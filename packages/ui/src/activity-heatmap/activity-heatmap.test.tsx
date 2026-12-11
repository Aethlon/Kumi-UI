/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ActivityHeatmap } from "./activity-heatmap"
import Example from "./examples/activity-heatmap"

const Story = () => <Example />

describe("activity-heatmap", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("counts active days, staggers cells in, and reads out the hovered day", () => {
    const { container } = render(
      <ActivityHeatmap levels={[0, 1, 2, 3, 4, 0, 2]} startDate="2026-12-07T00:00:00" />,
    )
    expect(screen.getByText(/5 \/ 7 ACTIVE DAYS/)).toBeTruthy()
    expect(container.querySelectorAll("[data-level]").length).toBe(7)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    const brightest = container.querySelector('[data-level="4"]')
    expect(brightest).toBeTruthy()
    fireEvent.mouseEnter(brightest as Element)
    expect(screen.getByText(/LEVEL 4 OF 4/)).toBeTruthy()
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
