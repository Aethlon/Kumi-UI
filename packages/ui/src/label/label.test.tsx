/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, render } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import Example from "./examples/label"
import { Label } from "./label"

const Story = () => <Example />

afterEach(cleanup)

describe("label", () => {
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

describe("Label interaction polish", () => {
  it("transitions color and opacity with the snappy ease and honours disabled groups", () => {
    const { container } = render(
      <div className="group" data-disabled="true">
        <Label htmlFor="polish-field">Grid address</Label>
        <input id="polish-field" />
      </div>,
    )
    const label = container.querySelector('[data-slot="label"]')
    expect(label?.className).toContain("transition-[color,opacity]")
    expect(label?.className).toContain("duration-150")
    expect(label?.className).toContain("group-data-[disabled=true]:opacity-50")
    expect(label?.className).toContain("group-focus-within:text-foreground")
    expect(label?.getAttribute("for")).toBe("polish-field")
  })
})
