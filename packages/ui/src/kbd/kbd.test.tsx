/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Kbd } from "./kbd"
import Example from "./examples/kbd"

const Story = () => <Example />

describe("kbd", () => {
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

  it("depresses a keycap when pressed", () => {
    const { container } = render(<Kbd data-pressed="true">K</Kbd>)
    const key = container.querySelector('[data-slot="kbd"]')
    expect(key?.getAttribute("data-pressed")).toBe("true")
    expect(key?.className).toContain("data-[pressed=true]:translate-y-px")
    expect(key?.className).toContain("motion-reduce:transition-none")
  })
})

describe("KbdExample", () => {
  it("stays static under reduced motion, presses one key and hands over", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()

    const pressed = container.querySelectorAll('[data-slot="kbd"][data-pressed="true"]')
    expect(pressed).toHaveLength(1)
    expect(pressed[0]?.textContent).toBe("⌘")
    expect(screen.getByText("Pressed ⌘")).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
