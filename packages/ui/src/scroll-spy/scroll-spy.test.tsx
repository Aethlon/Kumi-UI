/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScrollSpy } from "./scroll-spy"
import Example from "./examples/scroll-spy"

const Story = () => <Example />

describe("scroll-spy", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("marks the first section current with a tweened brand bar at 44px", () => {
    render(
      <>
        <ScrollSpy
          sections={[
            { id: "spy-a", label: "Alpha" },
            { id: "spy-b", label: "Beta" },
          ]}
        />
        <section id="spy-a">Alpha body</section>
        <section id="spy-b">Beta body</section>
      </>,
    )
    const alpha = screen.getByRole("button", { name: "Alpha" })
    expect(alpha.getAttribute("aria-current")).toBe("true")
    expect(alpha.getAttribute("data-active")).toBeTruthy()
    expect(alpha.className).toContain("min-h-11")
    expect(alpha.className).toContain("active:scale-[0.98]")
    const bar = alpha.querySelector('[data-state="active"]')
    expect(bar?.className).toContain("bg-brand")
    const beta = screen.getByRole("button", { name: "Beta" })
    expect(beta.getAttribute("aria-current")).toBeNull()
    expect(beta.querySelector('[data-state="inactive"]')).toBeTruthy()
  })

  it("example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Usage" }))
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
