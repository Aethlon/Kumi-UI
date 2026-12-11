/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { FormField } from "./form-field"
import { Input } from "../input/input"
import Example from "./examples/form-field"

afterEach(cleanup)

const Story = () => <Example />

describe("form-field", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("transitions data-state, reveals errors staged, and flags an over-limit counter", () => {
    const { container, rerender } = render(
      <FormField label="Code" required maxLength={4} value="AB" hint="Four chars max.">
        <Input />
      </FormField>,
    )
    const slot = container.querySelector('[data-slot="form-field"]')
    expect(slot?.getAttribute("data-state")).toBe("hint")
    expect(screen.getByText("2/4")).toBeTruthy()
    rerender(
      <FormField label="Code" required maxLength={4} value="ABCDE" error="Too long.">
        <Input />
      </FormField>,
    )
    expect(slot?.getAttribute("data-state")).toBe("error")
    expect(container.querySelector('[data-slot="form-field-message"]')?.className).toContain("grid-rows-[1fr]")
    expect(screen.getByRole("alert").className).toContain("s02-pop-in")
    const counter = screen.getByText("5/4")
    expect(counter.getAttribute("data-over-limit")).toBe("true")
    expect(counter.className).toContain("text-rx-rose")
    expect(counter.className).toContain("s02-pop-in")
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
