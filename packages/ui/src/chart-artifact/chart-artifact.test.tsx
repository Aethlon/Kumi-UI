/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/chart-artifact"
import { ChartArtifact } from "./chart-artifact"

const Story = () => <Example />

describe("chart-artifact", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("exposes every point as text and prints the last value in the footer", () => {
    render(
      <ChartArtifact
        title="Weekly relays"
        data={[
          { label: "MON", value: 118 },
          { label: "SUN", value: 171 },
        ]}
      />,
    )
    expect(screen.getByText("MON: 118")).toBeTruthy()
    expect(screen.getByText("SUN: 171")).toBeTruthy()
    expect(screen.getByText(/LAST 171/)).toBeTruthy()
  })

  it("shows the empty state instead of gating data behind the chart", () => {
    render(<ChartArtifact title="Empty" data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
  })

  it("renders the example in the autoplay state and hands over on pointer down", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
