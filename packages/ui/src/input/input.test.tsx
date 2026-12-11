/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Input } from "./input"
import Example from "./examples/input"

const Story = () => <Example />

describe("Input", () => {
  it("carries a 44px touch target, eased hover/focus tween and a visible focus ring", () => {
    render(<Input aria-label="Callsign" />)
    const input = screen.getByLabelText("Callsign")
    expect(input.className).toContain("min-h-11")
    expect(input.className).toContain("sm:min-h-9")
    expect(input.className).toContain("ease-snappy")
    expect(input.className).toContain("focus-visible:ring-3")
    expect(input.className).toContain("focus-visible:ring-ring/50")
    expect(input.className).toContain("hover:bg-muted/65")
    expect(input.className).toContain("motion-reduce:transition-none")
  })

  it("forwards typing, invalid and disabled state without losing the value", () => {
    render(<Input aria-label="Callsign" defaultValue="KX-42" aria-invalid disabled />)
    const input = screen.getByLabelText("Callsign") as HTMLInputElement
    expect(input.value).toBe("KX-42")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.className).toContain("aria-invalid:ring-2")
    expect(input.className).toContain("disabled:opacity-50")
  })

  it("hands the living example over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    const input = screen.getByLabelText("Callsign") as HTMLInputElement
    fireEvent.change(input, { target: { value: "VX-09" } })
    expect(input.value).toBe("VX-09")
  })
})

describe("input", () => {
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
