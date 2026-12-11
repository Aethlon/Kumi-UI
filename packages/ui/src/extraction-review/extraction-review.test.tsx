/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/extraction-review"

const Story = () => <Example />

describe("extraction-review", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("selects a field and shows its source span", () => {
    render(<Story />)
    const dueDate = screen.getByRole("button", { name: /Due date/ })
    fireEvent.click(dueDate)
    expect(dueDate.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/Payment due prior to year close/)).toBeTruthy()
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
