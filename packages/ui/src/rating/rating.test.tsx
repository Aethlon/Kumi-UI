/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Rating } from "./rating"
import Example from "./examples/rating"

afterEach(cleanup)

const Story = () => <Example />

describe("rating", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("commits stars, clears on re-click, and carries 44px press targets", () => {
    const onValueChange = vi.fn()
    render(<Rating defaultValue={2} onValueChange={onValueChange} />)
    const star = screen.getByRole("radio", { name: "4 out of 5 stars" })
    expect(star.className).toContain("pointer-coarse:min-h-11")
    expect(star.className).toContain("active:scale-[0.95]")
    expect(star.className).toContain("motion-safe:hover:scale-110")
    fireEvent.click(star)
    expect(onValueChange).toHaveBeenCalledWith(4)
    expect(screen.getByText("4/5")).toBeTruthy()
    fireEvent.click(star)
    expect(onValueChange).toHaveBeenLastCalledWith(0)
    expect(screen.getByText("0/5")).toBeTruthy()
  })

  it("previews on focus like hover", () => {
    render(<Rating defaultValue={1} />)
    const star = screen.getByRole("radio", { name: "5 out of 5 stars" })
    fireEvent.focus(star)
    // The readout stays at the committed value; the previewed star turns brand.
    expect(star.querySelector("svg")?.getAttribute("class")).toContain("text-brand")
    expect(screen.getByText("1/5")).toBeTruthy()
  })

  it("selects thumbs with aria-pressed and label words", () => {
    const onValueChange = vi.fn()
    render(<Rating mode="thumbs" defaultValue={0} onValueChange={onValueChange} />)
    const helpful = screen.getByRole("button", { name: "Helpful" })
    expect(helpful.getAttribute("aria-pressed")).toBe("false")
    expect(helpful.className).toContain("pointer-coarse:min-w-11")
    fireEvent.click(helpful)
    expect(onValueChange).toHaveBeenCalledWith(1)
    expect(helpful.getAttribute("aria-pressed")).toBe("true")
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
