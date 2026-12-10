/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PetriNet } from "./petri-net"
import Example from "./examples/petri-net"

const Story = () => <Example />

describe("petri-net", () => {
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

  it("fires an enabled transition and records the state change", () => {
    const onFire = vi.fn()
    const { container } = render(
      <PetriNet
        places={[
          { id: "requested", label: "Refresh requested", tokens: 2 },
          { id: "refreshing", label: "Refreshing token", tokens: 0 },
        ]}
        transitions={[
          { id: "start", label: "Start refresh", inputs: ["requested"], outputs: ["refreshing"] },
        ]}
        onFire={onFire}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Fire Start refresh/ }))
    expect(onFire).toHaveBeenCalledWith("start")
    expect(container.querySelector('[data-slot="petri-net"]')?.getAttribute("data-last-fired")).toBe("start")
    expect(container.querySelector("svg g.s02-list-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Fire Start refresh/ }).className).toContain("max-sm:min-h-11")
  })
})
