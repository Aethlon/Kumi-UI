/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DescriptionItem, DescriptionList } from "./description-list"
import Example from "./examples/description-list"

const Story = () => <Example />

describe("description-list", () => {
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

describe("DescriptionList upgrade", () => {
  it("renders label/value pairs with a hoverable, wrapping-safe item", () => {
    const { container } = render(
      <DescriptionList>
        <DescriptionItem label="Relay">RELAY-0420</DescriptionItem>
        <DescriptionItem label="State">ACTIVE</DescriptionItem>
      </DescriptionList>,
    )
    expect(screen.getByText("Relay")).toBeTruthy()
    expect(screen.getByText("RELAY-0420")).toBeTruthy()
    const item = container.querySelector('[data-slot="description-item"]')
    expect(item?.className).toContain("transition-colors")
    expect(item?.className).toContain("min-w-0")
  })
})
