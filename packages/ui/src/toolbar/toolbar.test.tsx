import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/toolbar"

const Story = () => <Example />

describe("toolbar", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
    const toolbar = screen.getByRole("toolbar", { name: "Selection actions" })
    expect(toolbar).toBeTruthy()
    expect(toolbar.getAttribute("aria-orientation")).toBe("horizontal")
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

  it("scrolls inside its own container at 390px without a hover-only lift", () => {
    render(<Story />)
    const toolbar = screen.getByRole("toolbar", { name: "Selection actions" })
    expect(toolbar.className).toContain("overflow-x-auto")
    expect(toolbar.className).toContain("overscroll-contain")
    expect(toolbar.className).not.toContain("hover:-translate-y-px")
    expect(screen.getByRole("separator")).toBeTruthy()
  })

  it("moves the pressed action on click (state, not timing)", () => {
    render(<Story />)
    expect(screen.getByRole("button", { name: /approve/i })).toHaveAttribute("aria-pressed", "true")
    fireEvent.click(screen.getByRole("button", { name: /duplicate/i }))
    expect(screen.getByRole("button", { name: /duplicate/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
    expect(screen.getByRole("button", { name: /approve/i })).toHaveAttribute(
      "aria-pressed",
      "false",
    )
    expect(screen.getByText("ACTION / DUPLICATE")).toBeTruthy()
  })
})
