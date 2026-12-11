/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BreakdownChart } from "./breakdown-chart"
import Example from "./examples/breakdown-chart"

const Story = () => <Example />

describe("breakdown-chart", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("switches slices from its tabs with 44px targets", () => {
    render(
      <BreakdownChart
        unit="K TOK"
        data={[
          { label: "Today", segments: [{ name: "Input", value: 100 }] },
          { label: "7D", segments: [{ name: "Input", value: 2810 }] },
        ]}
      />,
    )
    const tab = screen.getByRole("button", { name: "7D" })
    expect(tab.className).toContain("min-h-11")
    fireEvent.click(tab)
    expect(tab.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/2,810 K TOK/)).toBeTruthy()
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
