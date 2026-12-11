/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RatingInput } from "./rating-input"
import Example from "./examples/rating-input"

afterEach(cleanup)

const Story = () => <Example />

describe("rating-input", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("commits, clears on re-click, carries 44px targets, and moves with arrows", () => {
    const onValueChange = vi.fn()
    const { container } = render(<RatingInput defaultValue={2} onValueChange={onValueChange} />)
    const root = container.querySelector('[data-slot="rating-input"]')
    expect(root?.getAttribute("data-value")).toBe("2")
    const third = screen.getByRole("radio", { name: "3 of 5" })
    expect(third.className).toContain("pointer-coarse:min-h-11")
    expect(third.className).toContain("pointer-coarse:min-w-11")
    expect(third.className).toContain("active:scale-[0.92]")
    expect((third as HTMLElement).tabIndex).toBe(-1)
    expect((screen.getByRole("radio", { name: "2 of 5" }) as HTMLElement).tabIndex).toBe(0)

    fireEvent.click(third)
    expect(onValueChange).toHaveBeenCalledWith(3)
    expect(root?.getAttribute("data-value")).toBe("3")
    fireEvent.click(third)
    expect(onValueChange).toHaveBeenLastCalledWith(0)

    fireEvent.keyDown(screen.getByRole("radio", { name: "1 of 5" }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenLastCalledWith(2)
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<RatingInput defaultValue={1} disabled onValueChange={onValueChange} />)
    const star = screen.getByRole("radio", { name: "4 of 5" })
    expect((star as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(star)
    expect(onValueChange).not.toHaveBeenCalled()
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
