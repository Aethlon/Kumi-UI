/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThreatModel } from "./threat-model"
import Example from "./examples/threat-model"

const Story = () => <Example />

describe("threat-model", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("reports flow risk counts with printed legend words", () => {
    const { container } = render(
      <ThreatModel
        nodes={[
          { id: "a", label: "A", kind: "actor" },
          { id: "b", label: "B", kind: "process" },
        ]}
        flows={[{ from: "a", to: "b", label: "call", risk: "high" }]}
      />,
    )
    const root = container.querySelector('[data-slot="threat-model"]')
    expect(root?.getAttribute("data-flow-counts")).toBe("0/0/1")
    expect(screen.getByText(/HIGH · 1/)).toBeTruthy()
    expect(screen.getByText(/1 FLOWS · 1 HIGH/)).toBeTruthy()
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
