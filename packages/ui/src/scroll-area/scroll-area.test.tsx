/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScrollArea } from "./scroll-area"
import Example from "./examples/scroll-area"

const Story = () => <Example />

describe("scroll-area", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("contains overscroll in its viewport with a visible focus ring", () => {
    const { container } = render(
      <ScrollArea className="h-40">
        <p>Scrollable content</p>
      </ScrollArea>,
    )
    const viewport = container.querySelector('[data-slot="scroll-area-viewport"]')
    expect(viewport?.className).toContain("overscroll-contain")
    expect(viewport?.className).toContain("focus-visible:ring-3")
    expect(viewport?.className).toContain("duration-150")
  })

  it("example shows its scroll position and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    expect(container.textContent).toContain("POSITION / TOP")
    fireEvent.pointerDown(loop)
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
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
