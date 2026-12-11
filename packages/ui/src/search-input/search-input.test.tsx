/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SearchInput } from "./search-input"
import Example from "./examples/search-input"

const Story = () => <Example />

describe("search-input", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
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

describe("SearchInput interaction state", () => {
  it("exposes has-value state and clears on Escape with a 44px target", () => {
    const onValueChange = vi.fn()
    const { container } = render(
      <SearchInput aria-label="Search relays" defaultValue="oven" onValueChange={onValueChange} />,
    )
    const root = container.querySelector('[data-slot="search-input"]') as HTMLElement
    expect(root.getAttribute("data-has-value")).toBe("true")
    const clear = screen.getByRole("button", { name: /[Cc]lear search/ })
    expect(clear.className).toContain("min-h-11")
    expect(clear.className).toContain("active:scale-[0.98]")
    const input = screen.getByLabelText("Search relays")
    fireEvent.keyDown(input, { key: "Escape" })
    expect(onValueChange).toHaveBeenCalledWith("")
    expect(root.getAttribute("data-has-value")).toBeNull()
  })
})
