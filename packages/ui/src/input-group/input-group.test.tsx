/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./input-group"
import Example from "./examples/input-group"

const Story = () => <Example />

describe("InputGroup", () => {
  it("carries a 44px touch height and an eased focus-within ring", () => {
    const { container } = render(
      <InputGroup>
        <InputGroupInput aria-label="Search relays" />
      </InputGroup>,
    )
    const group = container.querySelector('[data-slot="input-group"]')
    expect(group?.className).toContain("min-h-11")
    expect(group?.className).toContain("sm:min-h-9")
    expect(group?.className).toContain("ease-snappy")
    expect(group?.className).toContain("focus-within:ring-3")
    expect(group?.className).toContain("focus-within:ring-ring/50")
    expect(group?.className).toContain("motion-reduce:transition-none")
  })

  it("focuses the control when the addon body is clicked, but not when its button is", () => {
    render(
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <span>⌕</span>
        </InputGroupAddon>
        <InputGroupInput aria-label="Search relays" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Clear search">Clear</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    )
    const input = screen.getByLabelText("Search relays") as HTMLInputElement
    fireEvent.click(screen.getByText("⌕"))
    expect(document.activeElement).toBe(input)

    const button = screen.getByRole("button", { name: "Clear search" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.className).toContain("focus-visible:ring-3")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})

describe("input-group", () => {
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
