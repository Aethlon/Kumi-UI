/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ColorPicker } from "./color-picker"
import Example from "./examples/color-picker"

describe("ColorPicker interactions", () => {
  it("opens the preset popover, marks the active preset and emits on pick", async () => {
    const onValueChange = vi.fn()
    render(<ColorPicker value="#2dd4bf" onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Pick a color" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")

    fireEvent.click(trigger)
    const active = await screen.findByRole("button", { name: "Preset #2dd4bf" })
    expect(active.getAttribute("aria-pressed")).toBe("true")
    expect(active.className).toContain("active:scale-[0.98]")
    expect(active.querySelector(".s02-pop-in")).toBeTruthy()

    fireEvent.click(await screen.findByRole("button", { name: "Preset #38bdf8" }))
    expect(onValueChange).toHaveBeenCalledWith("#38bdf8")
  })
})

const Story = () => <Example />

describe("color-picker", () => {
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
